import type { PageQuery, PublicationPageFilters } from '@indoor/data';
import type { VenueId } from '@indoor/domain';
import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { data } from '../../app/data-client';

export const activePublicationKey = (venueId: VenueId) =>
  ['publications', venueId, 'active'] as const;

const historyKey = (venueId: VenueId) => ['publications', venueId, 'history'] as const;

export function useActivePublication(venueId: VenueId) {
  return useQuery({
    queryKey: activePublicationKey(venueId),
    queryFn: () => data.publications.active(venueId),
  });
}

/** Satu halaman riwayat versi dari server; halaman lama tetap tampil selama memuat. */
export function usePublicationHistoryPage(
  venueId: VenueId,
  query: PageQuery<PublicationPageFilters>,
) {
  return useQuery({
    queryKey: [...historyKey(venueId), query],
    queryFn: () => data.publications.historyPage(venueId, query),
    placeholderData: keepPreviousData,
  });
}

/** Versi aktif dan riwayat berubah setelah publish atau rollback, berhasil maupun tidak. */
function useRefreshPublications(venueId: VenueId) {
  const queryClient = useQueryClient();
  return () => queryClient.invalidateQueries({ queryKey: ['publications', venueId] });
}

export function usePublish(venueId: VenueId) {
  const refresh = useRefreshPublications(venueId);
  return useMutation({
    mutationFn: (notes: string) => data.publications.publish(venueId, notes),
    onSettled: refresh,
  });
}

export function useRollback(venueId: VenueId) {
  const refresh = useRefreshPublications(venueId);
  return useMutation({
    mutationFn: ({ version, notes }: { version: number; notes: string }) =>
      data.publications.rollback(venueId, version, notes),
    onSettled: refresh,
  });
}

/** Validasi draft di server; hasil terakhir disimpan di mutation (dijalankan atas permintaan). */
export function useValidateDraft(venueId: VenueId) {
  return useMutation({ mutationFn: () => data.publications.validate(venueId) });
}

/** Ringkasan perubahan draft sejak versi aktif; dihitung server atas permintaan. */
export function useDraftChanges(venueId: VenueId) {
  return useMutation({ mutationFn: () => data.publications.changes(venueId) });
}

/** Snapshot draft untuk preview; dibangun server di memori setiap diminta. */
export function useDraftPreview(venueId: VenueId) {
  return useMutation({ mutationFn: () => data.publications.preview(venueId) });
}

const schedulesKey = (venueId: VenueId) => ['publish-schedules', venueId] as const;

/**
 * Jadwal publish venue. Selama ada jadwal menunggu, daftar diperbarui berkala agar hasil yang
 * dijalankan server (terbit atau gagal) tampil tanpa memuat ulang halaman.
 */
export function usePublishSchedules(venueId: VenueId) {
  return useQuery({
    queryKey: schedulesKey(venueId),
    queryFn: () => data.publishSchedules.list(venueId),
    refetchInterval: (query) =>
      query.state.data?.some((s) => s.status === 'pending' || s.status === 'running')
        ? 30_000
        : false,
  });
}

function useRefreshSchedules(venueId: VenueId) {
  const queryClient = useQueryClient();
  return () => queryClient.invalidateQueries({ queryKey: schedulesKey(venueId) });
}

export function useSchedulePublish(venueId: VenueId) {
  const refresh = useRefreshSchedules(venueId);
  return useMutation({
    mutationFn: ({ runAt, notes }: { runAt: string; notes: string }) =>
      data.publishSchedules.schedule(venueId, runAt, notes),
    onSettled: refresh,
  });
}

export function useCancelSchedule(venueId: VenueId) {
  const refresh = useRefreshSchedules(venueId);
  return useMutation({
    mutationFn: (id: string) => data.publishSchedules.cancel(id),
    onSettled: refresh,
  });
}
