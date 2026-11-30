#!/usr/bin/env python3
"""
Walk content/**/index.html, inject `{{slotName}}` placeholders where the
H1 and every H2 live, and emit a TypeScript defaults file keyed by the
content path. gar-hub's dynamic [[...slug]] route merges CREOS overrides
over these defaults at render time via lib/cmsCopy.ts.

page_key convention: `gar-hub.<path>` with `/` → `.` as separator. So
content/scrap-metal/aluminum/index.html → gar-hub.scrap-metal.aluminum.

Idempotent — skips headings that already contain `{{`.
"""
import os, re, json, html as htmllib

REPO = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
CONTENT = os.path.join(REPO, "content")

HEAD_RE = re.compile(r"(<h([12])\b[^>]*>)(.*?)(</h\2>)", re.S | re.I)

def clean_text(inner: str) -> str:
    text = re.sub(r"<[^>]+>", "", inner)
    text = htmllib.unescape(text)
    text = re.sub(r"\s+", " ", text).strip()
    return text

def page_key_from_path(rel_dir: str) -> str:
    # content/main → gar-hub.main
    # content/scrap-metal/aluminum → gar-hub.scrap-metal.aluminum
    parts = rel_dir.split(os.sep)
    return "gar-hub." + ".".join(parts)

defaults: dict[str, dict[str, str]] = {}
touched = 0

for root, _dirs, files in os.walk(CONTENT):
    if "index.html" not in files:
        continue
    rel_dir = os.path.relpath(root, CONTENT)
    if rel_dir == ".":
        # content/index.html doesn't exist in gar-hub; skip just in case
        continue
    path = os.path.join(root, "index.html")
    with open(path) as f:
        html = f.read()

    slots: dict[str, str] = {}
    state = {"h2": 0}
    def repl(m: re.Match) -> str:
        open_tag, level, inner, close_tag = m.group(1), m.group(2), m.group(3), m.group(4)
        if "{{" in inner:
            return m.group(0)
        default = clean_text(inner)
        if not default:
            return m.group(0)
        if level == "1":
            key = "hero_headline"
        else:
            state["h2"] += 1
            key = f"section_{state['h2']}_title"
        slots[key] = default
        return f"{open_tag}{{{{{key}}}}}{close_tag}"

    new_html = HEAD_RE.sub(repl, html)
    if new_html != html:
        with open(path, "w") as f:
            f.write(new_html)
        touched += 1
    if slots:
        defaults[page_key_from_path(rel_dir)] = slots

print(f"  {touched} files touched, {len(defaults)} page keys registered")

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
    " */",
    "import type { SlotMap } from './cmsCopy';",
    "",
    "export const PAGE_SLOT_DEFAULTS: Record<string, SlotMap> = ",
    json.dumps(defaults, indent=2, ensure_ascii=False),
    ";",
    "",
    "/** Convert a content dir path (as the dynamic route receives) to its page_key. */",
    "export function pageKeyForPath(contentPath: string): string {",
    "  return 'gar-hub.' + contentPath.split('/').join('.');",
    "}",
]
with open(ts, "w") as f:
    f.write("\n".join(lines))
print(f"  wrote: {ts}")
