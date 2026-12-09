import { ADMIN_MODULES } from '@indoor/domain';
import { describe, expect, it } from 'vitest';
import { ONBOARDING_TOUR } from '../features/help/tour';
import routerSource from '../router.tsx?raw';
import { MODULE_NAV } from './navigation';
import { MODULE_TOURS, PAGE_TOURS, ROUTES_WITHOUT_TOUR } from './page-tours';

const sources = {
  ...import.meta.glob<string>('../**/*.tsx', { query: '?raw', import: 'default', eager: true }),
  ...import.meta.glob<string>('../../../../packages/ui/src/**/*.tsx', {
    query: '?raw',
    import: 'default',
    eager: true,
  }),
};

/** Nilai `data-tour` di kode (juga prop `tour` yang diteruskan ke `data-tour`) dan awalan templat. */
function tourTargetsInSource() {
  const exact = new Set<string>();
  const prefixes: string[] = [];
  for (const source of Object.values(sources)) {
    for (const [, value = ''] of source.matchAll(/\b(?:data-tour|tour)="([^"]+)"/g)) {
      exact.add(value);
    }
    for (const [, prefix = ''] of source.matchAll(/data-tour=\{`([^`$]+)\$\{/g)) {
      prefixes.push(prefix);
    }
  }
  return (target: string) => exact.has(target) || prefixes.some((p) => target.startsWith(p));
}

const allTours = [
  ...Object.values(MODULE_TOURS),
  ...Object.values(PAGE_TOURS),
  // Tur pengenalan dipasang di kerangka Admin, bukan di satu rute.
  ONBOARDING_TOUR,
];
const normalize = (path: string) => path.replace(/^\//, '');

describe('registri tur Admin', () => {
  it('setiap menu navigasi punya tur yang berisi langkah', () => {
    for (const module of ADMIN_MODULES) {
      expect(MODULE_NAV[module], module).toBeDefined();
      expect(MODULE_TOURS[module]?.steps.length ?? 0, module).toBeGreaterThan(1);
    }
  });

  it('setiap rute di router punya tur atau tercatat tanpa tur beserta alasannya', () => {
    const covered = new Set(
      [
        ...Object.values(MODULE_NAV).map((nav) => nav.path),
        ...Object.keys(PAGE_TOURS),
        ...Object.keys(ROUTES_WITHOUT_TOUR),
        // Kerangka Admin; berandanya mengalihkan ke menu pertama yang boleh dibuka.
        '/',
      ].map(normalize),
    );
    const paths = [...routerSource.matchAll(/path: '([^']+)'/g)].map(([, path]) => path as string);
    expect(paths.length).toBeGreaterThan(10);
    const missing = paths.filter((path) => !covered.has(normalize(path)));
    expect(missing).toEqual([]);
  });

  it('id tur unik dan setiap sasaran langkah ada sebagai data-tour di kode', () => {
    const ids = allTours.map((tour) => tour.id);
    expect(new Set(ids).size).toBe(ids.length);
    const exists = tourTargetsInSource();
    const missing = allTours.flatMap((tour) =>
      tour.steps.flatMap((step) =>
        step.target && !exists(step.target) ? [`${tour.id}: ${step.target}`] : [],
      ),
    );
    expect(missing).toEqual([]);
  });
});
