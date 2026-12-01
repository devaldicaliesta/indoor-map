import { Button } from '@indoor/ui';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { data } from '../../data/client';
import { useInfoPointMode } from '../../infopoint/info-point-mode';
import { PrivateSignIn } from './private-access';

/**
 * "Masuk sebagai staf" di panel info venue publik: petugas yang masuk mendapat jalur terbatas
 * kelompoknya. Tidak tampil di Info Point (rute di sana selalu publik) atau saat sudah masuk.
 */
export function StaffSignIn() {
  const { t } = useTranslation();
  const infoPoint = useInfoPointMode();
  const queryClient = useQueryClient();
  const [open, setOpen] = useState(false);
  const profile = useQuery({
    queryKey: ['visitor-account'],
    queryFn: () => data.auth.getCurrentProfile(),
    staleTime: Number.POSITIVE_INFINITY,
    enabled: !infoPoint,
  });
  if (infoPoint || profile.isPending || profile.data) return null;
  return (
    <div className="grid justify-items-start gap-3 border-line border-t pt-3">
      {open ? (
        <>
          <PrivateSignIn
            title={t('staff.title')}
            description={t('staff.description')}
            onSignedIn={() => {
              setOpen(false);
              void queryClient.invalidateQueries({ queryKey: ['visitor-account'] });
              void queryClient.invalidateQueries({ queryKey: ['restricted-graphs'] });
            }}
          />
          <Button size="sm" variant="ghost" onClick={() => setOpen(false)}>
            {t('private.cancel')}
          </Button>
        </>
      ) : (
        <Button size="sm" onClick={() => setOpen(true)}>
          {t('staff.signIn')}
        </Button>
      )}
    </div>
  );
}
