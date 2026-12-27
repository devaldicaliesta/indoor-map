import { readFileSync, writeFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import { createRepositories } from '../../../../packages/data/src/client';
import { insertVenue, signedInDb } from '../../../../packages/data/test/support/full-venue';
import type { VenueId } from '../../../../packages/domain/src/index';
import { airportVenue } from '../../../../packages/domain/test/fixtures/demo-venues/index';

function required(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`${name} belum diisi.`);
  return value;
}

it('venue Info Point uji', { timeout: 300_000 }, async () => {
  const db = await signedInDb(required('SUPABASE_API_URL'), required('SUPABASE_ANON_KEY'), {
    email: 'admin@local.test',
    password: required('SEED_ADMIN_PASSWORD'),
  });
  const data = createRepositories(db);
  await data.systemSettings.update({ publicVisitorUrl: required('UJI_VISITOR_URL') });
  const fixture = airportVenue();
  const ring = fixture.buildings[0]?.footprint?.coordinates[0] ?? [];
  const middle = (axis: 0 | 1) => {
    const values = ring.map((p) => p[axis]);
    return (Math.min(...values) + Math.max(...values)) / 2;
  };
  const center: [number, number] = [middle(0), middle(1)];
  const { venueId, source } = await insertVenue(db, fixture.venue.name, fixture, center);
  const id = venueId as VenueId;
  const logo = new URL('../../../../packages/data/test/seed/logos/airport.png', import.meta.url);
  await data.venues.uploadLogo(id, new Blob([readFileSync(logo)], { type: 'image/png' }));
  await data.venues.setInfoPointPairingRequired(id, true);
  const findings = await data.publications.validate(id);
  expect(findings.filter((f) => f.severity === 'error')).toEqual([]);
  const { version } = await data.publications.publish(id, 'Uji TC-DEV-04');
  const infoPointId = source.infoPoints.find((i) => i.code === 'BDR-BERANGKAT')?.id;
  const infoPoint = (await data.infoPoints.list(id)).find((i) => i.id === infoPointId);
  expect(infoPoint).toBeDefined();
  writeFileSync(
    required('UJI_OUT'),
    JSON.stringify({ venueId, infoPointId, code: infoPoint?.code, version }),
  );
});
