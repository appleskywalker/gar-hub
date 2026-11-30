/**
 * Which host is this request for? gar-hub serves BOTH garittenhouse.com
 * (the asset-recovery/plant-decommissioning hub) and gar-usa.com (the
 * smelter site). They share /shared/ assets but their homepages and
 * internal catalogs differ. nginx on puffcast handles all the URL
 * rewriting (alias /asset-recovery/ -> /ar/, etc.) — this app just
 * needs to serve the HTML content at the internal path nginx asks for.
 *
 * Returns the content root dir for the homepage of this host. Non-
 * homepage requests are dispatched by [...slug] directly.
 */
export type GarHost = 'garittenhouse' | 'gar-usa';

export function garHostFor(host: string | null | undefined): GarHost {
  if (!host) return 'gar-usa';
  const h = host.toLowerCase().split(':')[0].replace(/^www\./, '');
  if (h === 'garittenhouse.com') return 'garittenhouse';
  return 'gar-usa';
}

export function homepageContentDir(host: GarHost): string {
  // garittenhouse.com's root is the asset-recovery index (content/main-ar/).
  // gar-usa.com's root is the smelter index (content/main/).
  return host === 'garittenhouse' ? 'main-ar' : 'main';
}
