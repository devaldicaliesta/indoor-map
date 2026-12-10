import { type AdminAction, canUser, licenseAllows } from '@indoor/domain';
import {
  TourButton,
  type TourDefinition,
  type TourLabels,
  type TourSeenStore,
  tourKey,
  useTour,
} from '@indoor/ui';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useCallback } from 'react';
import { ONBOARDING_TOUR } from '../features/help/tour';
import { useLicenseReadOnly } from './auth/can';
import { useCurrentProfile } from './auth/current-profile';
import { data } from './data-client';

export type AdminTour = TourDefinition<AdminAction>;

const LABELS: TourLabels = {
  next: 'Lanjut',
  previous: 'Kembali',
  done: 'Selesai',
  skip: 'Lewati',
  progress: '{{current}} dari {{total}}',
};

const seenKey = ['tours', 'seen'] as const;

/** Status tur di server, per pengguna: tur yang dilewati tidak tampil lagi di perangkat lain. */
function useTourStore(enabled: boolean): TourSeenStore {
  const queryClient = useQueryClient();
  const seen = useQuery({
    queryKey: seenKey,
    queryFn: () => data.tours.seen(),
    enabled,
    staleTime: Number.POSITIVE_INFINITY,
  });
  const mark = useMutation({
    mutationFn: (key: string) => data.tours.markSeen(key),
    onMutate: (key) => {
      queryClient.setQueryData<string[]>(seenKey, (keys = []) =>
        keys.includes(key) ? keys : [...keys, key],
      );
    },
  });
  return {
    // Status yang gagal dibaca dianggap sudah dilihat: lebih baik tur tidak muncul daripada
    // muncul di setiap halaman.
    seen: (key) => (seen.error ? true : seen.data?.includes(key)),
    // Tanpa akun (Aktivasi instalasi baru) tidak ada tempat menyimpan status.
    markSeen: (key) => {
      if (enabled) mark.mutate(key);
    },
  };
}

/** Tur halaman Admin: langkah mengikuti role dan lisensi, status disimpan per akun. */
export function useAdminTour(tour: AdminTour, { autoStart = true } = {}) {
  const profile = useCurrentProfile().data ?? null;
  const readOnly = useLicenseReadOnly();
  const store = useTourStore(profile !== null);
  const allows = useCallback(
    (action: AdminAction) =>
      profile !== null && canUser(profile, action) && licenseAllows(action, !readOnly),
    [profile, readOnly],
  );
  // Tur halaman menunggu tur pengenalan selesai atau dilewati, agar saat pertama masuk tidak ada
  // dua tur yang berebut layar.
  const afterOnboarding =
    tour.id === ONBOARDING_TOUR.id || store.seen(tourKey(ONBOARDING_TOUR)) === true;
  return useTour({
    tour,
    labels: LABELS,
    can: allows,
    store,
    autoStart: autoStart && profile !== null && afterOnboarding,
    autoStartByDefault: import.meta.env.VITE_TOUR_AUTOSTART !== 'off',
  });
}

/** Tur pengenalan mulai sendiri di halaman mana pun saat pengguna pertama kali masuk Admin. */
export function OnboardingTour() {
  useAdminTour(ONBOARDING_TOUR);
  return null;
}

export function AdminTourButton({ tour, autoStart }: { tour: AdminTour; autoStart?: boolean }) {
  const { start } = useAdminTour(tour, autoStart === undefined ? {} : { autoStart });
  return <TourButton label="Tur halaman" size="sm" onClick={() => void start()} />;
}
