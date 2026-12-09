import type { TFunction } from 'i18next';
import { describe, expect, it } from 'vitest';
import { ROUTE_TOURS, ROUTES_WITHOUT_TOUR } from '../src/app/route-tours';
import { homeTour } from '../src/features/home/tour';
import { infoPointTour, venueTour } from '../src/features/venue/tour';
import routerSource from '../src/router.tsx?raw';

const t = ((key: string) => key) as unknown as TFunction;
const showSheet = () => async () => {};
const TOURS = [homeTour(t), venueTour(t, 'Venue', showSheet), infoPointTour(t)];

const sources = [
  ...Object.values(
    import.meta.glob<string>('../src/**/*.tsx', { query: '?raw', import: 'default', eager: true }),
  ),
  ...Object.values(
    import.meta.glob<string>('../../../packages/ui/src/**/*.tsx', {
      query: '?raw',
      import: 'default',
      eager: true,
    }),
  ),
];
const targetsInSource = new Set(
  sources.flatMap((source) => [...source.matchAll(/data-tour="([^"]+)"/g)].map(([, v]) => v)),
);

describe('registri tur Visitor dan Info Point', () => {
  it('setiap rute di router punya tur atau tercatat tanpa tur beserta alasannya', () => {
    const paths = [...routerSource.matchAll(/path: '([^']+)'/g)].map(([, path]) => path as string);
    expect(paths.length).toBeGreaterThan(4);
    const missing = paths.filter((path) => !(path in ROUTE_TOURS || path in ROUTES_WITHOUT_TOUR));
    expect(missing).toEqual([]);
  });

  it('tur yang didaftarkan rute memang ada, dan id-nya unik', () => {
    const ids = TOURS.map((tour) => tour.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const [path, tourIds] of Object.entries(ROUTE_TOURS)) {
      expect(tourIds.length, path).toBeGreaterThan(0);
      for (const id of tourIds) expect(ids, path).toContain(id);
    }
  });

  it('setiap sasaran langkah ada sebagai data-tour di kode', () => {
    const missing = TOURS.flatMap((tour) =>
      tour.steps.flatMap((step) =>
        step.target && !targetsInSource.has(step.target) ? [`${tour.id}: ${step.target}`] : [],
      ),
    );
    expect(missing).toEqual([]);
  });
});
