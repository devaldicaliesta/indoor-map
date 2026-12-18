import type { PageQuery, PlacementDecision, PlacementPageFilters } from '@indoor/data';
import type { PlacementInput, VenueId } from '@indoor/domain';
import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { data } from '../../app/data-client';

export const PLACEMENTS_REFRESH_MS = 60_000;

const placementsKey = (venueId: VenueId) => ['placements', venueId] as const;

export function usePlacementPage(venueId: VenueId, query: PageQuery<PlacementPageFilters>) {
  return useQuery({
    queryKey: [...placementsKey(venueId), 'page', query],
    queryFn: () => data.placements.listPage(venueId, query),
    placeholderData: keepPreviousData,
    refetchInterval: PLACEMENTS_REFRESH_MS,
  });
}

export interface PlacementSave {
  id: string | null;
  input: PlacementInput;
  image: File | null;
  /** Ajukan setelah tersimpan. */
  submit: boolean;
}

export function usePlacementMutations(venueId: VenueId) {
  const queryClient = useQueryClient();
  const onSettled = () => queryClient.invalidateQueries({ queryKey: placementsKey(venueId) });
  return {
    save: useMutation({
      mutationFn: async ({ id, input, image, submit }: PlacementSave) => {
        const uploaded = image ? await data.placements.uploadImage(venueId, image) : null;
        const next = uploaded ? { ...input, imagePath: uploaded } : input;
        const saved = id
          ? await data.placements.update(id, next)
          : await data.placements.create(venueId, next);
        return submit && (saved.status === 'draft' || saved.status === 'rejected')
          ? data.placements.submit(saved.id)
          : saved;
      },
      onSettled,
    }),
    submit: useMutation({ mutationFn: (id: string) => data.placements.submit(id), onSettled }),
    moderate: useMutation({
      mutationFn: ({ id, decision }: { id: string; decision: PlacementDecision }) =>
        data.placements.moderate(id, decision),
      onSettled,
    }),
    end: useMutation({ mutationFn: (id: string) => data.placements.end(id), onSettled }),
    remove: useMutation({ mutationFn: (id: string) => data.placements.remove(id), onSettled }),
  };
}

export const placementImageUrl = (path: string) => data.placements.imageUrl(path);
