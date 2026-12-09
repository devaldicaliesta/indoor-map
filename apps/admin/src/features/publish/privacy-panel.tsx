import type { Venue } from '@indoor/domain';
import { Button, toast } from '@indoor/ui';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { data } from '../../app/data-client';
import { FormNotice } from '../auth/auth-layout';

const OPTIONS = [
  {
    value: false,
    label: 'Publik',
    description: 'Siapa pun yang punya tautan bisa membuka peta, termasuk lewat embed dan minimap.',
  },
  {
    value: true,
    label: 'Privat',
    description:
      'Hanya pengguna yang masuk dan punya akses ke venue ini (role apa pun, termasuk Viewer). Cocok untuk kantor atau pabrik.',
  },
] as const;

export function PrivacyPanel({ venue }: { venue: Venue }) {
  const queryClient = useQueryClient();
  const [choice, setChoice] = useState(venue.isPrivate);
  const save = useMutation({
    mutationFn: (isPrivate: boolean) => data.venues.setPrivacy(venue.id, isPrivate),
    onSuccess: async (_, isPrivate) => {
      await queryClient.invalidateQueries({ queryKey: ['venue', venue.id] });
      await queryClient.invalidateQueries({ queryKey: ['venues'] });
      toast.success(isPrivate ? 'Peta kini privat' : 'Peta kini publik');
    },
  });
  const changed = choice !== venue.isPrivate || save.isError;

  return (
    <section
      data-tour="publish-privacy"
      aria-labelledby="privacy-title"
      className="grid max-w-3xl gap-3 rounded-md border border-line bg-surface p-(--panel-padding)"
    >
      <h2 id="privacy-title" className="font-bold">
        Akses peta
      </h2>
      <fieldset className="grid gap-2">
        <legend className="sr-only">Siapa yang bisa membuka peta di Visitor</legend>
        {OPTIONS.map((option) => (
          <label
            key={option.label}
            className="flex cursor-pointer items-start gap-3 rounded-sm border border-line p-3 has-checked:border-ink"
          >
            <input
              type="radio"
              name="venue-privacy"
              className="mt-1"
              checked={choice === option.value}
              onChange={() => setChoice(option.value)}
            />
            <span className="grid gap-0.5">
              <span className="font-bold">{option.label}</span>
              <span className="text-ink-muted text-sm">{option.description}</span>
            </span>
          </label>
        ))}
      </fieldset>
      {choice ? (
        <FormNotice tone="info">
          Snapshot dan jalur rute disimpan di penyimpanan privat dan berlaku untuk versi aktif serta
          semua versi lama. Logo, foto, dan model 3D tetap di penyimpanan aset dengan alamat acak
          yang hanya tercantum di snapshot. Perangkat yang pernah membuka peta publiknya bisa masih
          menyimpan salinan lama.
        </FormNotice>
      ) : null}
      {save.error ? <FormNotice tone="error">{save.error.message}</FormNotice> : null}
      <div>
        <Button
          variant="primary"
          disabled={!changed || save.isPending}
          onClick={() => save.mutate(choice)}
        >
          {save.isPending ? 'Menyimpan…' : save.isError ? 'Coba simpan lagi' : 'Simpan akses peta'}
        </Button>
      </div>
    </section>
  );
}
