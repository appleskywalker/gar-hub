import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { headers } from 'next/headers';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { garHostFor, homepageContentDir, type GarHost } from '@/lib/host';
import { getSlots, substituteSlots } from '@/lib/cmsCopy';
import { PAGE_SLOT_DEFAULTS, pageKeyForPath } from '@/lib/page-slots';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

type Params = { slug?: string[] };

type Loaded = {
  title: string | null;
  description: string | null;
  headInline: string;
  body: string;
};

async function loadContent(contentPath: string): Promise<Loaded | null> {
  try {
    const file = join(process.cwd(), 'content', contentPath, 'index.html');
    const html = await readFile(file, 'utf-8');

    // Pull the full <head> inner content, minus <title> (which Next
    // owns via metadata). Everything else — <style>, <script>, <link>,
    // <meta> — ships verbatim into the shell's <head> via an inline
    // <style>-safe injection in the body (dangerouslySet inside a
    // <div hidden>). Scripts that reference /shared/* run on load as
    // long as nginx is still serving /shared/.
    const headMatch = html.match(/<head[^>]*>([\s\S]*?)<\/head>/i);
    const bodyMatch = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
    if (!bodyMatch) return null;

    const headInner = headMatch ? headMatch[1] : '';
    const titleMatch = headInner.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    const descMatch  = headInner.match(/<meta[^>]+name=["']description["'][^>]*content=["']([^"']*)["'][^>]*>/i);

    // Strip the title tag from the head content — Next's metadata will
    // own that. Keep everything else (styles, meta, links, scripts).
    const headInline = headInner
      .replace(/<title[^>]*>[\s\S]*?<\/title>/i, '')
      .trim();

    // Decode the common HTML entities the content HTML carries, so Next's
    // metadata API doesn't re-escape them (giving `&amp;amp;` in the
    // rendered title). Metadata values are UTF-8 strings, not HTML.
    const decode = (s: string) =>
      s.replace(/&amp;/g, '&')
       .replace(/&quot;/g, '"')
       .replace(/&#39;/g, "'")
       .replace(/&apos;/g, "'")
       .replace(/&lt;/g, '<')
       .replace(/&gt;/g, '>');
    return {
      title: titleMatch ? decode(titleMatch[1].trim()) : null,
      description: descMatch ? decode(descMatch[1].trim()) : null,
      headInline,
      body: bodyMatch[1],
    };
  } catch {
    return null;
  }
}

async function resolveContentPath(slug: string[] | undefined): Promise<{ path: string; host: GarHost } | null> {
  const h = await headers();
  const host = garHostFor(h.get('host'));
  if (!slug || slug.length === 0) {
    return { path: homepageContentDir(host), host };
  }
  const path = slug.join('/');
  if (path.includes('..')) return null;
  return { path, host };
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const resolved = await resolveContentPath(slug);
  if (!resolved) return {};
  const content = await loadContent(resolved.path);
  if (!content) return {};
  return {
    title: content.title || undefined,
    description: content.description || undefined,
  };
}

export default async function CatchAll({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const resolved = await resolveContentPath(slug);
  if (!resolved) notFound();
  const content = await loadContent(resolved.path);
  if (!content) notFound();

  // Phase 3.5: fetch CMS slot overrides and substitute `{{slotName}}`
  // placeholders in the HTML. Defaults in lib/page-slots.ts; CREOS
  // overrides via /api/public/page-content/gar-hub.<path>. Edits in
  // /cms/page-content propagate within ~60s.
  const pageKey = pageKeyForPath(resolved.path);
  const slots = await getSlots(pageKey, PAGE_SLOT_DEFAULTS[pageKey] || {});
  const resolvedBody = substituteSlots(content.body, slots);
  const resolvedHead = substituteSlots(content.headInline, slots);

  return (
    <>
      {/* Inline the page's <head> content (styles, meta, links, scripts)
          into the body — Next's layout owns the real <head>. */}
      <div
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: resolvedHead }}
        suppressHydrationWarning
      />
      <div
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: resolvedBody }}
        suppressHydrationWarning
      />
    </>
  );
}
