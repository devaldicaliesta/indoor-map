import { afterEach, describe, expect, it, vi } from 'vitest';

// Test Visitor berjalan di Node: modul i18n membaca bahasa dokumen dan perangkat saat dimuat.
vi.stubGlobal('document', { documentElement: { lang: '' } });
vi.stubGlobal('navigator', { languages: ['id-ID'] });
const { applyVenueLabels, i18next } = await import('./index');

const text = (language: 'id' | 'en', key: string) => i18next.getFixedT(language)(key);

describe('istilah venue di Visitor', () => {
  afterEach(() => applyVenueLabels(undefined));

  it('tanpa label memakai istilah bawaan', () => {
    expect(text('id', 'search.label')).toBe('Cari lokasi');
    expect(text('en', 'search.label')).toBe('Search locations');
    expect(text('id', 'events.heading')).toBe('Event & Promo');
  });

  it('label venue mengganti istilah per bahasa; bahasa tanpa label tetap bawaan', () => {
    applyVenueLabels({
      location: { id: 'Poli & Ruangan', en: 'Clinics & Rooms' },
      event: { id: 'Agenda' },
    });
    expect(text('id', 'search.label')).toBe('Cari Poli & Ruangan');
    expect(text('id', 'explore.directoryTitle')).toBe('Semua Poli & Ruangan A–Z');
    expect(text('en', 'search.placeholder')).toBe('Search Clinics & Rooms…');
    expect(text('id', 'events.chip')).toBe('Agenda');
    expect(text('en', 'events.chip')).toBe('Events & Deals');

    applyVenueLabels(undefined);
    expect(text('id', 'search.label')).toBe('Cari lokasi');
    expect(text('id', 'events.chip')).toBe('Event & Promo');
  });
});
