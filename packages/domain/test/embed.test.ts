import { describe, expect, it } from 'vitest';
import {
  decodeDeepLink,
  EMBED_MINIMAP_SIZE,
  iframeCode,
  LocationIdSchema,
  minimapUrl,
  VenueIdSchema,
  venueLinkUrl,
} from '../src';

const venueId = VenueIdSchema.parse('675a7e25-4413-5cd3-93db-4d1ede832633');
const locationId = LocationIdSchema.parse('0a9b3f6e-1c2d-4e5f-8a9b-0c1d2e3f4a05');

describe('embed', () => {
  it('tautan langsung venue memakai URL publik Visitor tanpa garis miring ganda', () => {
    expect(venueLinkUrl('https://peta.rs.id/', venueId)).toBe(`https://peta.rs.id/v/${venueId}`);
  });

  it('URL minimap memuat venue dan lokasi yang bisa dibaca deep link', () => {
    const url = minimapUrl('https://peta.rs.id//', venueId, locationId);
    expect(url).toBe(`https://peta.rs.id/minimap/v/${venueId}?loc=${locationId}`);
    expect(decodeDeepLink(url.replace('https://peta.rs.id', ''))).toEqual({ venueId, locationId });
  });

  it('kode iframe meng-escape judul dan atribut', () => {
    const code = iframeCode(
      'https://peta.rs.id/v/x?a=1&b=2',
      'RS "Sehat" <Utama>',
      EMBED_MINIMAP_SIZE,
    );
    expect(code).toBe(
      '<iframe src="https://peta.rs.id/v/x?a=1&amp;b=2" title="RS &quot;Sehat&quot; &lt;Utama&gt;" width="400" height="300" style="border:0" loading="lazy" allow="geolocation; fullscreen" referrerpolicy="strict-origin-when-cross-origin"></iframe>',
    );
  });
});
