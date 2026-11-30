#!/usr/bin/env python3
"""
Walk content/**/index.html and inject `{{slotName}}` placeholders where
each page's editable copy lives. gar-hub's dynamic [[...slug]] route
merges CREOS overrides over these defaults at render time.

Phase 3.5 (initial): H1 → {{hero_headline}}, H2s → {{section_N_title}}.
Phase 3.6 (this pass): also the FIRST <p> immediately following each
heading → {{hero_lead_html}} / {{section_N_lead_html}}. The `_html`
suffix tells cmsCopy.ts to pass the value through raw (no entity-escape),
so lead copy can carry <strong>, <em>, <a>, etc.

page_key convention: `gar-hub.<path>` with `/` → `.` as separator.

Idempotent — skips elements that already contain `{{`.
"""
import os, re, json, html as htmllib

REPO = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
CONTENT = os.path.join(REPO, "content")

# Match: <h1>...</h1> OR <h2>...</h2>, THEN optional whitespace, THEN an
# optional <p>...</p>. The paragraph is captured if present and is only
# treated as the heading's lead when nothing else (another section, a
# different tag) sits between them. We capture the surrounding tags so
# the replacement can preserve their attributes verbatim.
HEADING_LEAD_RE = re.compile(
    r"(<h([12])\b[^>]*>)(.*?)(</h\2>)(\s*)((?:<p\b[^>]*>)(.*?)(?:</p>))?",
    re.S | re.I,
)

def clean_text(inner: str) -> str:
    t = re.sub(r"<[^>]+>", "", inner)
    t = htmllib.unescape(t)
    t = re.sub(r"\s+", " ", t).strip()
    return t

def page_key_from_path(rel_dir: str) -> str:
    parts = rel_dir.split(os.sep)
    return "gar-hub." + ".".join(parts)

defaults: dict[str, dict[str, str]] = {}
touched = 0

for root, _dirs, files in os.walk(CONTENT):
    if "index.html" not in files:
        continue
    rel_dir = os.path.relpath(root, CONTENT)
    if rel_dir == ".":
        continue
    path = os.path.join(root, "index.html")
    with open(path) as f:
        html = f.read()

    slots: dict[str, str] = {}
    state = {"h2": 0}

    def repl(m: re.Match) -> str:
        open_h, level, inner_h, close_h, ws, _full_p, inner_p = (
            m.group(1), m.group(2), m.group(3), m.group(4), m.group(5), m.group(6), m.group(7)
        )
        has_p = _full_p is not None

        # Heading slot — hero_headline for H1, section_N_title for H2.
        if level == "1":
            h_key = "hero_headline"
            lead_key = "hero_lead_html"
        else:
            state["h2"] += 1
            h_key = f"section_{state['h2']}_title"
            lead_key = f"section_{state['h2']}_lead_html"

        # Rebuild heading (skip if already converted).
        if "{{" not in inner_h:
            heading_default = clean_text(inner_h)
            if heading_default:
                slots[h_key] = heading_default
                new_h = f"{open_h}{{{{{h_key}}}}}{close_h}"
            else:
                new_h = m.group(0)[:len(open_h) + len(inner_h) + len(close_h)]
        else:
            new_h = f"{open_h}{inner_h}{close_h}"

        # Rebuild paragraph if present and not already a placeholder.
        if has_p:
            if "{{" not in inner_p:
                # Preserve inline markup — keep <strong>, <em>, <a>, etc.
                # Only strip if empty.
                lead_default = inner_p.strip()
                if lead_default:
                    slots[lead_key] = lead_default
                    # Rebuild with original <p ...> tag attributes.
                    p_open = re.match(r"<p\b[^>]*>", _full_p).group(0)
                    new_p = f"{p_open}{{{{{lead_key}}}}}</p>"
                else:
                    new_p = _full_p
            else:
                new_p = _full_p
            return f"{new_h}{ws}{new_p}"
        else:
            return new_h + (ws or "")

    new_html = HEADING_LEAD_RE.sub(repl, html)
    if new_html != html:
        with open(path, "w") as f:
            f.write(new_html)
        touched += 1
    if slots:
        defaults[page_key_from_path(rel_dir)] = slots

print(f"  {touched} files touched, {len(defaults)} page keys, "
      f"{sum(len(s) for s in defaults.values())} total slots")

# Emit TS defaults.
ts = os.path.join(REPO, "lib", "page-slots.ts")
os.makedirs(os.path.dirname(ts), exist_ok=True)
lines = [
    "/**",
    " * Default slot values for every gar-hub content page. CREOS",
    " * /api/public/page-content/<pageKey> overrides any of these at",
    " * render time via lib/cmsCopy.ts. HTML placeholders in",
    " * content/<path>/index.html carry matching `{{slot}}` markers — do",
    " * not edit them by hand; re-run scripts/inject-slots.py after a",
    " * design update to regenerate both sides.",
    " *",
    " * page_key format: `gar-hub.<path>` with `/` → `.` as separator.",
    " *",
    " * Phase 3.5 slots: hero_headline, section_N_title.",
    " * Phase 3.6 slots: hero_lead_html, section_N_lead_html (raw HTML,",
    " * passes <strong>/<em>/<a> through unchanged).",
    " */",
    "import type { SlotMap } from './cmsCopy';",
    "",
    "export const PAGE_SLOT_DEFAULTS: Record<string, SlotMap> = ",
    json.dumps(defaults, indent=2, ensure_ascii=False),
    ";",
    "",
    "/** Convert a content dir path to its page_key. */",
    "export function pageKeyForPath(contentPath: string): string {",
    "  return 'gar-hub.' + contentPath.split('/').join('.');",
    "}",
]
with open(ts, "w") as f:
    f.write("\n".join(lines))
print(f"  wrote: {ts}")
