import { z } from 'zod';
import {
  FLOOR_STACK_GAP_MAX_M,
  FLOOR_STACK_OPACITY_MAX,
  FLOOR_STACK_OPACITY_MIN,
} from './floor-stack';
import { GeometrySchema, PolygonSchema, PositionSchema } from './geometry';
import { DEFAULT_INSTRUCTION_TEMPLATES } from './instruction-defaults';
import {
  LABEL_PLACEMENTS,
  LABEL_PRIORITY_LEVELS,
  LABEL_ZOOM_MAX,
  LABEL_ZOOM_MIN,
} from './label-settings';
import type { RestrictedGraph } from './restricted-graph';
import {
  INSTRUCTION_ACTIONS,
  SEARCH_TARGET_KINDS,
  SNAPSHOT_CONNECTOR_KINDS,
  SNAPSHOT_DISPLAY_MODES,
  SNAPSHOT_ESCALATOR_DIRECTIONS,
  SNAPSHOT_FEATURE_KINDS,
  SNAPSHOT_FIELD_TYPES,
  SNAPSHOT_LANGUAGES,
  SNAPSHOT_LOCATION_STATUSES,
  SNAPSHOT_NODE_ROLES,
  SNAPSHOT_OUTDOOR_SUBTYPES,
  SNAPSHOT_SCHEMA_VERSION,
  SNAPSHOT_UNIT_STATUSES,
  type Snapshot,
  type SnapshotGraph,
} from './snapshot';
import { ENTRANCE_KINDS, ENTRANCE_NAME_MAX, VENUE_ENTRANCES_MAX } from './venue-entrances';

const time = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/);
const SpanSchema = z.object({ opens: time, closes: time });
const HoursSchema = z.object({
  weekly: z.array(z.array(SpanSchema)).length(7),
  special: z.record(z.string().regex(/^\d{4}-\d{2}-\d{2}$/), z.array(SpanSchema)),
});

const id = z.string().min(1);
const labelZoom = z.number().int().min(LABEL_ZOOM_MIN).max(LABEL_ZOOM_MAX);
const text = z.string();
const TIME_OF_DAY = /^([01]\d|2[0-3]):[0-5]\d$/;
const nullableText = z.string().nullable();
const hexColor = z.string().regex(/^#[0-9a-f]{6}$/);
const byKind = <T extends z.ZodType>(value: T) =>
  z.partialRecord(z.enum(SNAPSHOT_FEATURE_KINDS), value);

const VenueSchema = z.object({
  id,
  name: text,
  timezone: text,
  defaultBuildingId: id.nullable(),
  defaultLanguage: z.enum(SNAPSHOT_LANGUAGES),
  logoPath: nullableText,
  camera: z
    .object({ center: PositionSchema, zoom: z.number(), pitch: z.number(), bearing: z.number() })
    .nullable(),
  display: z.object({
    defaultMode: z.enum(SNAPSHOT_DISPLAY_MODES),
    heights: byKind(z.number().min(0)),
    colors: byKind(text),
    stack: z.exactOptional(
      z.object({
        gapM: z.number().min(0).max(FLOOR_STACK_GAP_MAX_M),
        opacity: z.number().min(FLOOR_STACK_OPACITY_MIN).max(FLOOR_STACK_OPACITY_MAX),
      }),
    ),
  }),
  branding: z.exactOptional(
    z.object({
      displayName: nullableText,
      primaryColor: hexColor.nullable(),
      routeColor: hexColor.nullable(),
    }),
  ),
  labels: z.exactOptional(
    z.partialRecord(
      z.enum(['location', 'event']),
      z.partialRecord(z.enum(['id', 'en']), z.string().min(1).max(120)),
    ),
  ),
  entrances: z.exactOptional(
    z
      .array(
        z.object({
          kind: z.enum(ENTRANCE_KINDS),
          name: z.string().min(1).max(ENTRANCE_NAME_MAX),
          coordinates: PositionSchema,
        }),
      )
      .max(VENUE_ENTRANCES_MAX),
  ),
});

const BuildingSchema = z.object({
  id,
  name: text,
  code: text,
  footprint: PolygonSchema.nullable(),
  defaultFloorId: id.nullable(),
});

const FloorSchema = z.object({
  id,
  buildingId: id.nullable(),
  name: text,
  level: z.number().int(),
  heightM: z.number().positive(),
  isOutdoor: z.boolean(),
});

const FeatureSchema = z.object({
  type: z.literal('Feature'),
  id,
  geometry: GeometrySchema,
  properties: z.object({
    id,
    kind: z.enum(SNAPSHOT_FEATURE_KINDS),
    floorId: id,
    name: z.exactOptional(text),
    unitCode: z.exactOptional(text),
    unitStatus: z.exactOptional(z.enum(SNAPSHOT_UNIT_STATUSES)),
    height: z.exactOptional(z.number().min(0)),
    color: z.exactOptional(text),
    facilityTypeId: z.exactOptional(id),
    subtype: z.exactOptional(z.enum(SNAPSHOT_OUTDOOR_SUBTYPES)),
    model: z.exactOptional(text),
    modelScale: z.exactOptional(z.number().positive()),
    modelRotation: z.exactOptional(z.number().min(0).max(360)),
    baseHeight: z.exactOptional(z.number().min(0)),
    landmark: z.exactOptional(z.literal(true)),
    label: z.exactOptional(
      z.object({
        placement: z.exactOptional(z.enum(LABEL_PLACEMENTS)),
        priority: z.exactOptional(z.enum(LABEL_PRIORITY_LEVELS)),
        minZoom: z.exactOptional(labelZoom),
        maxZoom: z.exactOptional(labelZoom),
      }),
    ),
    activeFrom: z.exactOptional(z.iso.datetime({ offset: true })),
    activeUntil: z.exactOptional(z.iso.datetime({ offset: true })),
  }),
});

const LocationTypeSchema = z.object({
  id,
  name: text,
  icon: nullableText,
  color: nullableText,
  fields: z.array(
    z.object({
      key: text,
      label: text,
      type: z.enum(SNAPSHOT_FIELD_TYPES),
      options: z.array(text),
    }),
  ),
});

const LocationSchema = z.object({
  id,
  code: nullableText,
  name: text,
  description: nullableText,
  descriptionEn: text.exactOptional(),
  locationTypeId: id,
  status: z.enum(SNAPSHOT_LOCATION_STATUSES),
  openingDate: nullableText,
  categoryIds: z.array(id),
  unitIds: z.array(id),
  primaryUnitId: id.nullable(),
  logoPath: nullableText,
  photoPaths: z.array(text),
  fields: z.record(text, z.union([text, z.number(), z.boolean(), z.array(text)])),
  hours: HoursSchema.nullable(),
});

const GraphSchema = z.object({
  nodes: z.array(
    z.object({
      id,
      floorId: id,
      coordinates: PositionSchema,
      role: z.enum(SNAPSHOT_NODE_ROLES),
      featureId: id.nullable(),
    }),
  ),
  edges: z.array(
    z.object({
      id,
      floorId: id,
      from: id,
      to: id,
      lengthM: z.number().min(0),
      accessible: z.boolean(),
      oneWay: z.exactOptional(z.boolean()),
      hours: z.exactOptional(
        z
          .object({ open: z.string().regex(TIME_OF_DAY), close: z.string().regex(TIME_OF_DAY) })
          .nullable(),
      ),
    }),
  ),
  connectors: z.array(
    z.object({
      id,
      kind: z.enum(SNAPSHOT_CONNECTOR_KINDS),
      name: text,
      direction: z.enum(SNAPSHOT_ESCALATOR_DIRECTIONS).nullable(),
      accessible: z.boolean(),
      stops: z.array(z.object({ floorId: id, nodeId: id })),
    }),
  ),
});

const OriginPointSchema = z.object({
  id,
  floorId: id,
  name: text,
  coordinates: PositionSchema,
  headingDeg: z.number(),
  nodeId: id.nullable(),
  code: text,
});

const InfoPointSchema = z.object({
  id,
  code: text,
  name: text,
  floorId: id,
  coordinates: PositionSchema,
  headingDeg: z.number(),
  defaultMode: z.enum(SNAPSHOT_DISPLAY_MODES),
  force2d: z.boolean(),
  defaultLanguage: z.enum(SNAPSHOT_LANGUAGES),
  idleSeconds: z.number().int(),
  nodeId: id.nullable(),
  playlist: z
    .object({ slideSeconds: z.number().int().positive(), eventIds: z.array(id) })
    .nullable()
    .default(null),
});

/**
 * Skema snapshot untuk Visitor dan test. Anggota yang tidak dikenal dibuang, bukan ditolak,
 * agar Visitor lama yang masih di cache tetap bisa membaca snapshot yang menambah field baru.
 */
export const SnapshotSchema = z.object({
  schemaVersion: z.literal(SNAPSHOT_SCHEMA_VERSION),
  version: z.number().int().positive(),
  publishedAt: z.iso.datetime({ offset: true }),
  venue: VenueSchema,
  buildings: z.array(BuildingSchema),
  floors: z.array(FloorSchema),
  features: z.object({ type: z.literal('FeatureCollection'), features: z.array(FeatureSchema) }),
  facilityTypes: z.array(z.object({ id, name: text, icon: nullableText, isSafety: z.boolean() })),
  locations: z.array(LocationSchema),
  locationTypes: z.array(LocationTypeSchema),
  categories: z.array(
    z.object({
      id,
      locationTypeId: id,
      name: text,
      icon: nullableText,
      color: nullableText.exactOptional(),
      nameEn: text.exactOptional(),
    }),
  ),
  searchIndex: z.array(z.object({ kind: z.enum(SEARCH_TARGET_KINDS), id, text })),
  graph: GraphSchema,
  graphPath: text.exactOptional(),
  // Snapshot sebelum aksi `landmark` (T-541) belum memuatnya: memakai teks bawaan.
  instructionTemplates: z.preprocess(
    (value) =>
      typeof value === 'object' && value !== null && !('landmark' in value)
        ? { ...value, landmark: DEFAULT_INSTRUCTION_TEMPLATES.landmark }
        : value,
    z.record(z.enum(INSTRUCTION_ACTIONS), z.object({ id: text, en: text })),
  ),
  originPoints: z.array(OriginPointSchema),
  infoPoints: z.array(InfoPointSchema),
  enabledFeatures: z.array(text),
  basemap: z.object({ tileUrl: text, attribution: z.string() }).exactOptional(),
}) satisfies z.ZodType<Snapshot>;

export function parseSnapshot(value: unknown): Snapshot {
  return SnapshotSchema.parse(value);
}

/**
 * Pemeriksaan ringan untuk snapshot yang ditulis Edge Function `publish` sendiri: versi skema dan
 * bentuk atasnya saja. Pemeriksaan penuh `parseSnapshot` memakan ±0,2 s di HP kelas menengah
 * untuk venue 10 lantai, padahal isinya sudah dibangun dan diperiksa di server.
 */
const PublishedGraphShape = z.looseObject({
  nodes: z.array(z.unknown()),
  edges: z.array(z.unknown()),
  connectors: z.array(z.unknown()),
});

const PublishedSnapshotShape = z.looseObject({
  schemaVersion: z.literal(SNAPSHOT_SCHEMA_VERSION),
  version: z.number().int().positive(),
  publishedAt: z.string(),
  venue: z.looseObject({ id, name: text }),
  buildings: z.array(z.unknown()),
  floors: z.array(z.unknown()),
  features: z.looseObject({ type: z.literal('FeatureCollection'), features: z.array(z.unknown()) }),
  facilityTypes: z.array(z.unknown()),
  locations: z.array(z.unknown()),
  locationTypes: z.array(z.unknown()),
  categories: z.array(z.unknown()),
  searchIndex: z.array(z.unknown()),
  graph: z.lazy(() => PublishedGraphShape),
  graphPath: text.exactOptional(),
  instructionTemplates: z.record(z.string(), z.unknown()),
  originPoints: z.array(z.unknown()),
  infoPoints: z.array(z.unknown()),
  enabledFeatures: z.array(z.string()),
});

export function parsePublishedSnapshot(value: unknown): Snapshot {
  PublishedSnapshotShape.parse(value);
  return value as Snapshot;
}

/** Berkas graf terbit (`v{n}.graph.json`), diperiksa ringan seperti `parsePublishedSnapshot`. */
export function parsePublishedGraph(value: unknown): SnapshotGraph {
  PublishedGraphShape.parse(value);
  return value as SnapshotGraph;
}

/** Berkas graf terpisah (`v{n}.graph.json`). */
export function parseSnapshotGraph(value: unknown): SnapshotGraph {
  return GraphSchema.parse(value);
}

const RestrictedGraphSchema = z.object({ graph: GraphSchema, features: z.array(FeatureSchema) });

/** Berkas graf terbatas satu kelompok akses (`restricted-graphs/{venue}/v{n}/{kelompok}.json`). */
export function parseRestrictedGraph(value: unknown): RestrictedGraph {
  return RestrictedGraphSchema.parse(value) as RestrictedGraph;
}
