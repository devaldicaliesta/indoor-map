import { haversineM } from './distance';
import type { Position } from './geometry';

/** Sama dengan enum `node_role` di migrasi 0001. */
export const NAV_NODE_ROLES = ['path', 'entrance', 'origin', 'info_point', 'connector'] as const;
export type NavNodeRole = (typeof NAV_NODE_ROLES)[number];

/** Node graf jalur di satu lantai (tabel `nav_nodes`). */
export interface NavNode {
  id: string;
  floorId: string;
  coordinates: Position;
  role: NavNodeRole;
  /** Unit atau fasilitas yang dilayani titik masuk; `null` untuk node lain. */
  featureId: string | null;
}

/**
 * Jam buka harian edge, jam dinding venue `HH:MM`. `close` lebih awal dari `open` berarti melewati
 * tengah malam (misalnya 22:00–06:00).
 */
export interface EdgeHours {
  open: string;
  close: string;
}

/** Edge jalur antar-node di lantai yang sama (tabel `nav_edges`), dua arah kecuali `oneWay`. */
export interface NavEdge {
  id: string;
  floorId: string;
  from: string;
  to: string;
  lengthM: number;
  accessible: boolean;
  /** Hanya boleh dilalui dari `from` ke `to`. Tidak ada = dua arah. */
  oneWay?: boolean;
  /** Hanya bisa dilalui di dalam jam ini. Tidak ada = selalu terbuka. */
  hours?: EdgeHours | null;
  /** Jalur terbatas: hanya untuk anggota kelompok akses ini. Tidak ada = publik. */
  accessGroupId?: string | null;
}

/** Graf satu lantai, berkunci id. */
export interface NavGraph {
  nodes: Readonly<Record<string, NavNode>>;
  edges: Readonly<Record<string, NavEdge>>;
}

/** Panjang edge (m) dari posisi kedua node; dua desimal seperti kolom `nav_edges.length_m`. */
export function edgeLengthM(a: Position, b: Position): number {
  return Math.round(haversineM(a[0], a[1], b[0], b[1]) * 100) / 100;
}
