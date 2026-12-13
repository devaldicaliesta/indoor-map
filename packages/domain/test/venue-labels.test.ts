import { describe, expect, it } from 'vitest';
import {
  checkLabels,
  labelsInput,
  MAX_LABEL_LENGTH,
  parseLabels,
  termLabel,
  VENUE_TEMPLATES,
  VenueTemplateSchema,
} from '../src';

const blank = { location: { id: '', en: '' }, event: { id: '', en: '' } };

describe('label istilah venue', () => {
  it('membaca jsonb: istilah dan bahasa dikenal saja, dirapikan, kosong dan terlalu panjang dibuang', () => {
    expect(parseLabels(null)).toEqual({});
    expect(parseLabels([])).toEqual({});
    expect(
      parseLabels({
        location: { id: '  Poli   & Ruangan ', en: 'x'.repeat(MAX_LABEL_LENGTH + 1), fr: 'Lieux' },
        event: { id: '   ', en: 7 },
        unit: { id: 'Ruang' },
      }),
    ).toEqual({ location: { id: 'Poli & Ruangan' } });
    // Panjang dihitung per huruf, bukan per unit UTF-16.
    expect(parseLabels({ event: { id: '🏥'.repeat(MAX_LABEL_LENGTH) } }).event?.id).toHaveLength(
      MAX_LABEL_LENGTH * 2,
    );
  });

  it('istilah yang tampil: label bahasa itu, selain itu bawaan bahasa itu', () => {
    const labels = { location: { id: 'Poli & Ruangan' } };
    expect(termLabel(labels, 'location', 'id')).toBe('Poli & Ruangan');
    expect(termLabel(labels, 'location', 'en')).toBe('Locations');
    expect(termLabel(labels, 'event', 'id')).toBe('Event & Promo');
    expect(termLabel(undefined, 'event', 'en')).toBe('Events & Deals');
  });

  it('isian formulir: kosong dan sama dengan bawaan tidak disimpan; terlalu panjang ditolak', () => {
    expect(checkLabels(blank)).toEqual({ ok: true, value: {} });
    expect(
      checkLabels({
        location: { id: ' Poli & Ruangan ', en: 'Locations' },
        event: { id: 'Event & Promo', en: 'Happenings' },
      }),
    ).toEqual({
      ok: true,
      value: { location: { id: 'Poli & Ruangan' }, event: { en: 'Happenings' } },
    });
    expect(
      checkLabels({ ...blank, event: { id: 'a'.repeat(MAX_LABEL_LENGTH + 1), en: '' } }),
    ).toEqual({ ok: false, problems: { event: { id: 'too_long' } } });
    expect(labelsInput({ location: { en: 'Rooms' } })).toEqual({
      location: { id: '', en: 'Rooms' },
      event: { id: '', en: '' },
    });
  });

  it('template rumah sakit memberi istilah awal "Poli & Ruangan"; skema menolak istilah asing', () => {
    expect(VENUE_TEMPLATES.hospital.labels?.location).toEqual({
      id: 'Poli & Ruangan',
      en: 'Clinics & Rooms',
    });
    expect(VENUE_TEMPLATES.custom.labels).toBeUndefined();
    const bad = { ...VENUE_TEMPLATES.custom, labels: { unit: { id: 'Ruang' } } };
    expect(VenueTemplateSchema.safeParse(bad).success).toBe(false);
  });
});
