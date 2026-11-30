/**
 * CMS-override fetcher for gar-hub. Mirrors gar-feeders/lib/cmsCopy.ts.
 *
 * Reads editable copy from CREOS (/api/public/page-content/<pageKey>)
 * on app.bulldogbrokercre.com with 60s revalidate. Falls back to local
 * defaults on any failure so CREOS outages never blank a GAR page.
 *
 * Phase 3.5 (2026-11-30): extends the gar-hub HTML shim by substituting
 * `{{slotName}}` placeholders in each content/<path>/index.html at
 * render time. Edits in /cms/page-content propagate within ~60s; no code
 * deploy.
 */
export type SlotMap = Record<string, string>;

const CREOS_ORIGIN = 'https://app.bulldogbrokercre.com';

export async function getSlots(pageKey: string, localDefaults: SlotMap): Promise<SlotMap> {
  try {
    const url = `${CREOS_ORIGIN}/api/public/page-content/${encodeURIComponent(pageKey)}`;
    const res = await fetch(url, { next: { revalidate: 60 } });
    if (!res.ok) return localDefaults;
    const json = (await res.json()) as { data?: Record<string, unknown> };
    const remote = json?.data || {};
    const merged: SlotMap = { ...localDefaults };
    for (const [k, v] of Object.entries(remote)) {
      if (typeof v === 'string') merged[k] = v;
    }
    return merged;
  } catch {
    return localDefaults;
  }
}

export function escapeHtml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Replace every `{{slotName}}` in `html` with the matching value in
 * `slots`. Values are HTML-escaped by default; opt into raw HTML (for
 * slots containing e.g. <strong>) by naming the slot `*_html`. Unknown
 * placeholders stay as-is for debugging.
 */
export function substituteSlots(html: string, slots: SlotMap): string {
  return html.replace(/\{\{([a-z0-9_]+)\}\}/gi, (match, key: string) => {
    if (!(key in slots)) return match;
    const raw = slots[key];
    return key.endsWith('_html') ? raw : escapeHtml(raw);
  });
}
