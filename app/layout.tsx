/**
 * Chrome-free root layout. Each page's HTML carries its own fonts,
 * styles, header, and footer — we just render its body inside a bare
 * <html><body>. The Next.js skeleton adds charset + viewport.
 *
 * Shared cross-page CSS lives in globalStyles below. These rules style
 * a handful of section classes (.proof, .proof-grid, …) that appear
 * across ~18 content pages whose per-page <style> blocks never
 * defined them — the markup was there since the static-HTML days but
 * the styling was missing from the source. Scoping them here avoids
 * editing every HTML file; because they only match their class names
 * they do not leak into pages that don't use them.
 */
export const metadata = { title: 'GAR' };

const globalStyles = `
/* Proof row — dark strip between the hero and the GAR Metals division bar.
   Used on main-ar (garittenhouse.com homepage) and 17 other content pages. */
.proof {
  background: var(--gar-charcoal, #1A1A1A);
  padding: 2.5rem 3rem;
  position: relative;
  z-index: 2;
}
.proof-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));
  gap: 2rem;
  max-width: 1200px;
  margin: 0 auto;
  text-align: center;
}
.proof-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.4rem;
  min-width: 0;
}
.proof-num {
  font-family: var(--font-display, 'Bebas Neue'), sans-serif;
  font-size: 2.6rem;
  line-height: 1;
  color: var(--gar-orange, #E86A17);
  letter-spacing: 0.02em;
}
.proof-lab {
  font-family: var(--font-condensed, 'Barlow Condensed'), sans-serif;
  font-size: 0.85rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--gar-light-gray, #E5E5E5);
  line-height: 1.3;
}
@media (max-width: 720px) {
  .proof { padding: 2rem 1.25rem; }
  .proof-grid { gap: 1.25rem; }
  .proof-num { font-size: 2.1rem; }
  .proof-lab { font-size: 0.78rem; letter-spacing: 0.08em; }
}
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <style dangerouslySetInnerHTML={{ __html: globalStyles }} />
        {/* Google Analytics 4 — single site-wide tag. Replaces the per-page
            gtag snippets that only existed on the apex + a few pages, so EVERY
            gar-usa.com + garittenhouse.com page (incl. the range/demil forms)
            is now tracked. Also fires generate_lead on mailto: clicks (the
            /contact page and demil CTAs are email links). */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-KMLFR3CJ0Q"></script>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','G-KMLFR3CJ0Q');" +
              "document.addEventListener('click',function(e){var t=e.target;var a=t&&t.closest?t.closest('a[href^=\"mailto:\"]'):null;if(a&&window.gtag){var to=(a.getAttribute('href')||'').replace('mailto:','').split('?')[0];gtag('event','generate_lead',{method:'email',to:to,page:location.pathname});}},true);",
          }}
        />
      </head>
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
