import {
  ANALYTICS_KINDS,
  buildingFloors,
  buildingView,
  CROWD_DISCLAIMER,
  type CrowdReport,
  crowdCsv,
  crowdEdgeMarks,
  crowdEdgeNear,
  crowdHasData,
  crowdPlaceMarks,
  indexSnapshot,
  initialMapView,
  localDate,
  lockedFeatureMessage,
  type MapView,
  OUTDOOR_BUILDING,
  type Snapshot,
  summarizeCrowd,
  type VenueId,
  type VenueSummary,
  visibleFloorIds,
} from '@indoor/domain';
import {
  Button,
  EmptyState,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Skeleton,
} from '@indoor/ui';
import { DownloadIcon } from 'lucide-react';
import { useMemo, useState } from 'react';
import { FormNotice } from '../auth/auth-layout';
import { useVenueTimezone } from '../closures/queries';
import { useFeature } from '../license/queries';
import { number, saveCsv, savePdf, shiftDay } from './analytics-shared';
import { CrowdHours } from './crowd-hours';
import { CrowdMap } from './crowd-map';
import { crowdPdf } from './crowd-pdf';
import { CrowdTables } from './crowd-tables';
import { keyLabeler, useCrowdFacts, useSnapshotWithGraph } from './queries';

const RANGES = [7, 30, 90, 365] as const;
type Range = (typeof RANGES)[number];

function outdoorOf(snapshot: Snapshot) {
  return snapshot.floors.find((f) => f.isOutdoor);
}

/** Angka keramaian per lantai yang tampil, dari versi terbit terakhir. */
function useCrowdView(
  snapshot: Snapshot,
  facts: Parameters<typeof summarizeCrowd>[0],
  view: MapView,
) {
  const summary = useMemo(() => summarizeCrowd(facts), [facts]);
  const index = useMemo(() => indexSnapshot(snapshot), [snapshot]);
  const label = useMemo(() => keyLabeler(snapshot), [snapshot]);
  const edges = useMemo(() => crowdEdgeMarks(summary, snapshot.graph), [summary, snapshot]);
  const places = useMemo(() => crowdPlaceMarks(index, summary.places), [index, summary]);
  const near = useMemo(() => crowdEdgeNear(index, edges.marks), [index, edges]);
  const floorIds = useMemo(
    () => (view.floorId ? visibleFloorIds(snapshot, view.floorId) : []),
    [snapshot, view.floorId],
  );
  return { summary, label, edges, places, near, floorIds };
}

function CrowdDashboard({ venue, snapshot }: { venue: VenueSummary; snapshot: Snapshot }) {
  const venueId = venue.id as VenueId;
  const timezone = useVenueTimezone(venueId);
  const [range, setRange] = useState<Range>(30);
  const to = localDate(new Date(), timezone);
  const from = shiftDay(to, -(range - 1));
  const facts = useCrowdFacts(venueId, from, to, true);
  const [view, setView] = useState<MapView>(() => initialMapView(snapshot));
  const { summary, label, edges, places, near, floorIds } = useCrowdView(
    snapshot,
    facts.data ?? [],
    view,
  );

  const outdoor = outdoorOf(snapshot);
  const floors = view.buildingId ? buildingFloors(snapshot, view.buildingId) : [];
  const shown = new Set(floorIds);
  const placeName = (kind: string, id: string) => label('route_to', `${kind}:${id}`);
  const pathName = (edgeId: string) => {
    const place = near.get(edgeId);
    return place ? `dekat ${place}` : 'Ruas tanpa tempat bernama di dekatnya';
  };
  const floorName = (id: string) => snapshot.floors.find((f) => f.id === id)?.name ?? '';
  const building = snapshot.buildings.find((b) => b.id === view.buildingId);
  const scope = [building?.name, floorIds.map(floorName).join(' + ')].filter(Boolean).join(' · ');

  const report: CrowdReport = {
    title: `Keramaian ${venue.name}`,
    from,
    to,
    scope,
    places: places.marks
      .filter((p) => shown.has(p.floorId))
      .map((p) => ({
        id: `${p.kind}:${p.id}`,
        label: placeName(p.kind, p.id),
        opened: p.opened,
        routed: p.routed,
        total: p.total,
      })),
    paths: edges.marks
      .filter((e) => shown.has(e.floorId))
      .map((e) => ({
        id: e.edgeId,
        label: pathName(e.edgeId),
        lengthM: e.lengthM,
        count: e.count,
      })),
    outside: { places: places.outside, paths: edges.outside },
    hours: ANALYTICS_KINDS.map((kind) => ({ kind, grid: summary.hourGrid(kind) })).filter((h) =>
      crowdHasData(h.grid),
    ),
  };

  const describe = (key: string) => {
    const [kind = '', id] = key.split(':');
    const place = id ? places.marks.find((p) => p.kind === kind && p.id === id) : undefined;
    if (place) {
      return `${placeName(place.kind, place.id)}: ${number.format(place.total)} (dibuka ${number.format(place.opened)}, rute ${number.format(place.routed)})`;
    }
    const edge = edges.marks.find((e) => e.edgeId === key);
    return edge ? `Ruas ${pathName(edge.edgeId)}: ${number.format(edge.count)} rute melewati` : '';
  };

  const markedFloors = [...new Set([...edges.marks, ...places.marks].map((mark) => mark.floorId))];
  const filename = `keramaian-${from}-${to}`;

  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap items-end gap-3" data-tour="crowd-filters">
        <div className="grid gap-1 text-sm">
          <span id="crowd-range" className="font-bold">
            Periode
          </span>
          <Select value={String(range)} onValueChange={(v) => setRange(Number(v) as Range)}>
            <SelectTrigger className="w-44" aria-labelledby="crowd-range">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {RANGES.map((days) => (
                <SelectItem key={days} value={String(days)}>
                  {days} hari terakhir
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="grid gap-1 text-sm">
          <span id="crowd-building" className="font-bold">
            Gedung
          </span>
          <Select
            value={view.buildingId ?? OUTDOOR_BUILDING}
            onValueChange={(value) =>
              setView(
                value === OUTDOOR_BUILDING
                  ? { buildingId: null, floorId: outdoor?.id ?? null }
                  : buildingView(snapshot, value),
              )
            }
          >
            <SelectTrigger className="w-56" aria-labelledby="crowd-building">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {snapshot.buildings.map((b) => (
                <SelectItem key={b.id} value={b.id}>
                  {b.name}
                </SelectItem>
              ))}
              {outdoor ? <SelectItem value={OUTDOOR_BUILDING}>{outdoor.name}</SelectItem> : null}
            </SelectContent>
          </Select>
        </div>
        <p className="pb-2 text-ink-muted text-sm">
          {from} s.d. {to} ({timezone})
        </p>
        <div className="ml-auto flex gap-2" data-tour="crowd-export">
          <Button
            disabled={!facts.data}
            onClick={() => saveCsv(crowdCsv(report), `${filename}.csv`)}
          >
            <DownloadIcon aria-hidden="true" strokeWidth={1.75} />
            Export CSV
          </Button>
          <Button
            disabled={!facts.data}
            onClick={() => savePdf(crowdPdf(report), `${filename}.pdf`)}
          >
            <DownloadIcon aria-hidden="true" strokeWidth={1.75} />
            Export PDF
          </Button>
        </div>
      </div>
      <p
        className="rounded-md border border-line bg-canvas px-4 py-2 font-bold text-sm"
        data-testid="crowd-disclaimer"
      >
        {CROWD_DISCLAIMER} Angka di bawah ambang anonimitas tidak ditampilkan.
      </p>
      {facts.error ? <FormNotice tone="error">{facts.error.message}</FormNotice> : null}
      {facts.isPending ? (
        <Skeleton className="h-96" />
      ) : (
        <>
          <div data-tour="crowd-map">
            <CrowdMap
              snapshot={snapshot}
              floorIds={floorIds}
              floors={floors.map((f) => ({ id: f.id, label: f.name }))}
              floorId={view.floorId}
              markedFloors={markedFloors}
              onFloor={(floorId) => setView({ buildingId: view.buildingId, floorId })}
              edges={edges.marks}
              places={places.marks}
              describe={describe}
            />
          </div>
          <CrowdTables report={report} />
          <CrowdHours summary={summary} />
        </>
      )}
    </div>
  );
}

export function CrowdTab({ venue }: { venue: VenueSummary }) {
  const allowed = useFeature('crowd_insights');
  const snapshot = useSnapshotWithGraph(venue.id as VenueId, allowed);
  if (!allowed) {
    return (
      <EmptyState
        data-testid="crowd-locked"
        title="Data keramaian terkunci"
        description={`${lockedFeatureMessage('crowd_insights')} Dengan fitur ini, tab ini menampilkan peta minat per tempat, jalur yang paling sering dilewati rute, dan jam sibuk, dihitung dari pencarian dan rute pengunjung. Hubungi vendor untuk menambahkannya ke lisensi.`}
      />
    );
  }
  if (snapshot.isPending) return <Skeleton className="h-96" />;
  if (!snapshot.data) {
    return (
      <EmptyState
        title="Belum ada versi terbit"
        description="Peta keramaian memakai peta versi terbit terakhir. Terbitkan venue di menu Publish terlebih dahulu."
      />
    );
  }
  return <CrowdDashboard key={snapshot.data.version} venue={venue} snapshot={snapshot.data} />;
}
