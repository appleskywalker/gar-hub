# gar-hub

Next.js app serving the 65 HTML pages of garittenhouse.com AND gar-usa.com
on a single pm2 process (port 3022). Each content file lives in
`content/<path>/index.html` — the dynamic `[[...slug]]` route reads and
renders the matching file.

## Hosts

| Host | Role | Homepage content | Robots |
|---|---|---|---|
| garittenhouse.com | asset-recovery / plant-decommissioning hub | `content/main-ar/index.html` | indexable |
| gar-usa.com | smelter site | `content/main/index.html` | indexable |

Both share the `/shared/` static asset tree (fonts, images, scripts) which
nginx continues to serve directly — not through this app.

## URL rewrites

nginx owns the URL-dispatch layer (see /etc/nginx/sites-enabled/garittenhouse.com
and gar-usa.com on the puffcast droplet). Friendly URLs like
`/asset-recovery/`, `/plant-decommissioning/`, `/consulting/` are aliased
inside nginx to the internal content paths (`/ar/`, `/demo/`, `/consult/`),
and this app serves whatever path nginx sends it.

The nginx alias blocks are now `proxy_pass http://127.0.0.1:3022/<internal>/`
rather than `root /var/www/garittenhouse/<internal>/`.

## Add a new page

1. Drop the HTML file at `content/<slug>/index.html`
2. Commit
3. `bash deploy.sh` on the droplet
4. (If the URL on the live site should differ from `<slug>`, add an
   nginx alias block on the droplet.)

## Follow-up (not done today)

Per [[feedback_all_sites_cms_driven]] 2026-11-22, body copy on every
page should move into CREOS `page_content` slots (same pattern as
`gar-feeders` Phase 2). 65 pages × ~10 slots each = ~650 slots. Track
as a separate task; the migration today only moved the SITES onto
Next.js infrastructure.
