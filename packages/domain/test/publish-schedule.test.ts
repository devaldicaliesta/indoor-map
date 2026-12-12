import { describe, expect, it } from 'vitest';
import { type PublishSchedule, pendingSchedule, scheduleRunProblem } from '../src/publish-schedule';

const now = new Date('2026-12-11T10:00:00Z');

describe('scheduleRunProblem', () => {
  it('menerima waktu di masa depan dalam setahun', () => {
    expect(scheduleRunProblem('2026-12-11T10:05:00Z', now)).toBeNull();
    expect(scheduleRunProblem('2027-12-10T10:00:00Z', now)).toBeNull();
  });

  it('menolak waktu kosong atau rusak', () => {
    expect(scheduleRunProblem(null, now)).toBe('Isi tanggal dan jam terbit.');
    expect(scheduleRunProblem('besok', now)).toBe('Isi tanggal dan jam terbit.');
  });

  it('menolak waktu lampau atau kurang dari satu menit lagi', () => {
    expect(scheduleRunProblem('2026-12-11T09:59:00Z', now)).toMatch(/satu menit/);
    expect(scheduleRunProblem('2026-12-11T10:00:30Z', now)).toMatch(/satu menit/);
  });

  it('menolak waktu lebih dari setahun', () => {
    expect(scheduleRunProblem('2027-12-12T10:00:00Z', now)).toMatch(/satu tahun/);
  });
});

describe('pendingSchedule', () => {
  const base: PublishSchedule = {
    id: 'a',
    runAt: '2026-12-12T10:00:00Z',
    notes: null,
    status: 'cancelled',
    createdByName: null,
    createdAt: '2026-12-11T10:00:00Z',
    publicationVersion: null,
    error: null,
  };

  it('memilih jadwal yang masih menunggu', () => {
    expect(pendingSchedule([base, { ...base, id: 'b', status: 'pending' }])?.id).toBe('b');
    expect(pendingSchedule([base])).toBeNull();
  });
});
