import type { SnapshotFeature } from '@indoor/domain';
import { describe, expect, it } from 'vitest';
import {
  instructionPlaceholders,
  instructionText,
  nearestLandmark,
  type RouteLeg,
  routeLandmarks,
  routeSteps,
  unknownPlaceholders,
} from '../src';
import { DEFAULT_TEMPLATES } from './fixtures/instruction-templates';
import { BUILDINGS, FLOORS, m, walk } from './fixtures/route-legs';

const square = (x: number, y: number, size: number) => ({
  type: 'Polygon' as const,
  coordinates: [[m(x, y), m(x + size, y), m(x + size, y + size), m(x, y + size), m(x, y)]],
});

const feature = (
  id: string,
  geometry: SnapshotFeature['geometry'],
  properties: Partial<SnapshotFeature['properties']>,
): SnapshotFeature => ({
  type: 'Feature',
  id,
  geometry,
  properties: { id, kind: 'unit', floorId: 'a-gf', ...properties },
});

// Jalan 20 m ke utara lalu belok kanan 90° di (0, 20).
const route = { legs: [walk('a-gf', [m(0, 0), m(0, 20), m(20, 20)])] as RouteLeg[] };
const turnOf = (steps: ReturnType<typeof routeSteps>) =>
  steps.find((s) => s.action === 'turn_right');

describe('routeLandmarks', () => {
  it('memakai titik jenis landmark dan fitur bertanda yang bernama', () => {
    const landmarks = routeLandmarks([
      feature('atrium', square(2, 22, 6), {
        kind: 'corridor',
        name: 'Atrium Utama',
        landmark: true,
      }),
      feature(
        'air',
        { type: 'Point', coordinates: m(1, 1) },
        { kind: 'landmark', name: ' Air Mancur ' },
      ),
      feature('tanpa-nama', square(0, 0, 2), { landmark: true }),
      feature(
        'pintu',
        { type: 'Point', coordinates: m(0, 0) },
        { kind: 'door', name: 'Pintu', landmark: true },
      ),
      feature('biasa', square(0, 0, 2), { name: 'Ruang' }),
    ]);
    expect(landmarks.map((l) => l.name)).toEqual(['Atrium Utama', 'Air Mancur']);
  });
});

describe('nearestLandmark', () => {
  const landmarks = routeLandmarks([
    feature('atrium', square(2, 22, 6), { kind: 'corridor', name: 'Atrium Utama', landmark: true }),
    feature('loket', { type: 'Point', coordinates: m(0, 26) }, { kind: 'landmark', name: 'Loket' }),
    feature('jauh', { type: 'Point', coordinates: m(0, 40) }, { kind: 'landmark', name: 'Taman' }),
    feature('atas', square(0, 18, 4), { floorId: 'a-l2', name: 'Lobi L2', landmark: true }),
  ]);

  it('mengukur ke tepi poligon, bukan ke titik tengahnya', () => {
    // Tepi atrium 2,8 m dari belokan; titik loket 6 m.
    expect(nearestLandmark(landmarks, 'a-gf', m(0, 20))?.name).toBe('Atrium Utama');
  });

  it('poligon yang memuat titik berjarak 0; lantai lain dan yang terlalu jauh diabaikan', () => {
    expect(nearestLandmark(landmarks, 'a-gf', m(5, 25))?.name).toBe('Atrium Utama');
    expect(nearestLandmark(landmarks, 'a-gf', m(0, 52))).toBeNull();
    expect(nearestLandmark(landmarks, 'a-l2', m(2, 20))?.name).toBe('Lobi L2');
  });
});

describe('routeSteps dengan landmark', () => {
  it('belokan di dekat landmark menyebut nama landmark; langkah lain tidak', () => {
    const steps = routeSteps(route, FLOORS, [
      { floorId: 'a-gf', name: 'Atrium Utama', geometry: square(2, 22, 6) },
    ]);
    expect(turnOf(steps)?.landmark).toBe('Atrium Utama');
    expect(steps.filter((s) => s.landmark)).toHaveLength(1);
  });

  it('tanpa landmark dalam 10 m, belokan tanpa nama', () => {
    const steps = routeSteps(route, FLOORS, [
      { floorId: 'a-gf', name: 'Taman', geometry: { type: 'Point', coordinates: m(0, 40) } },
    ]);
    expect(turnOf(steps)).not.toHaveProperty('landmark');
  });
});

describe('instructionText dengan landmark', () => {
  const context = (language: 'id' | 'en', templates = DEFAULT_TEMPLATES) => ({
    templates,
    language,
    floors: FLOORS,
    buildings: BUILDINGS,
    origin: 'Lobi',
    destination: 'Radiologi',
  });
  const step = {
    action: 'turn_left' as const,
    floorId: 'a-gf',
    buildingId: 'a',
    coordinates: [m(0, 0)],
    distanceM: 0,
    landmark: 'Atrium Utama',
  };

  it('menambahkan teks landmark ke teks belok (ID/EN)', () => {
    expect(instructionText(step, context('id'))).toBe('Belok kiri setelah Atrium Utama');
    expect(instructionText(step, context('en'))).toBe('Turn left after Atrium Utama');
  });

  it('teks landmark kosong di kedua bahasa berarti tidak dipakai', () => {
    const templates = { ...DEFAULT_TEMPLATES, landmark: { id: '', en: '' } };
    expect(instructionText(step, context('id', templates))).toBe('Belok kiri');
  });

  it('{landmark} hanya untuk teks tambahan landmark', () => {
    expect(instructionPlaceholders('landmark')).toEqual(['landmark']);
    expect(unknownPlaceholders('turn_left', 'Belok kiri di {landmark}')).toEqual(['landmark']);
    expect(unknownPlaceholders('landmark', 'dekat {landmark} {floor}')).toEqual(['floor']);
  });
});
