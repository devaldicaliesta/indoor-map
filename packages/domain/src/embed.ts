import { deepLinkUrl, encodeDeepLink } from './deep-link';
import type { LocationId, VenueId } from './ids';
import { trimTrailingSlashes } from './url';

export const MINIMAP_PATH_PREFIX = '/minimap';

export interface IframeSize {
  width: string;
  height: string;
}

export const EMBED_MAP_SIZE: IframeSize = { width: '100%', height: '600' };
export const EMBED_MINIMAP_SIZE: IframeSize = { width: '400', height: '300' };

export function venueLinkUrl(publicUrl: string, venueId: VenueId): string {
  return deepLinkUrl(publicUrl, { venueId });
}

export function minimapUrl(publicUrl: string, venueId: VenueId, locationId: LocationId): string {
  return `${trimTrailingSlashes(publicUrl)}${MINIMAP_PATH_PREFIX}${encodeDeepLink({ venueId, locationId })}`;
}

const escapeAttribute = (value: string) =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');

export function iframeCode(src: string, title: string, size: IframeSize): string {
  const attributes: [string, string][] = [
    ['src', src],
    ['title', title],
    ['width', size.width],
    ['height', size.height],
    ['style', 'border:0'],
    ['loading', 'lazy'],
    ['allow', 'geolocation; fullscreen'],
    ['referrerpolicy', 'strict-origin-when-cross-origin'],
  ];
  return `<iframe ${attributes.map(([name, value]) => `${name}="${escapeAttribute(value)}"`).join(' ')}></iframe>`;
}
