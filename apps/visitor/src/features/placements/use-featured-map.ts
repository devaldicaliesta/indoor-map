import type { Snapshot } from '@indoor/domain';
import { type FeaturedMark, type MapInstance, setFeaturedMarks } from '@indoor/map-core';
import { useEffect, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { placementViewed } from '../analytics/placement-events';
import { LABEL_FONT } from '../map/label-font';
import { originView } from '../origin/origin-model';
import { useExplore, useExploreStore } from '../search/explore-context';

/** Penanda lokasi unggulan di lantai yang tampil, dengan label Iklan/Sponsor. */
export function useFeaturedMap(
  map: MapInstance | null,
  snapshot: Snapshot,
  floorIds: readonly string[],
) {
  const { t } = useTranslation();
  const { index } = useExplore();
  const featured = useExploreStore((s) => s.placements.featuredLocations);
  const owners = useExploreStore((s) => s.placements.featuredPlacementIds);
  const marks = useMemo<FeaturedMark[]>(
    () =>
      [...featured].flatMap(([locationId, kind]) => {
        const view = originView(snapshot, index, { kind: 'location', locationId });
        if (!view || !floorIds.includes(view.floorId)) return [];
        const label = kind === 'sponsor' ? t('placements.sponsor') : t('placements.ad');
        return [{ id: locationId, position: [view.position[0], view.position[1]], label }];
      }),
    [featured, snapshot, index, floorIds, t],
  );
  useEffect(() => {
    if (!map) return;
    setFeaturedMarks(map, marks, LABEL_FONT.name);
    for (const mark of marks) {
      const placementId = owners.get(mark.id);
      if (placementId) placementViewed(placementId);
    }
  }, [map, marks, owners]);
  return marks.length;
}
