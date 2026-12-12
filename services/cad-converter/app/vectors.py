"""Vektor DXF: dinding dan ruang dari layer terpilih, dalam koordinat piksel gambar denah.

Gambar denah DXF (`render_svg`) dibingkai oleh batas layer gambarnya; vektor dipetakan ke
bingkai yang sama sehingga Admin menempatkannya lewat georeferensi denah seperti hasil scan.
Ruang diambil dari polyline tertutup di layer ruang; tanpa layer ruang, ruang dicari dari
daerah tertutup yang dibentuk dinding, dengan bukaan pintu sampai 1 m dianggap tertutup.
"""

from __future__ import annotations

import math

import cv2
import numpy as np
from ezdxf import path as ezpath
from ezdxf import units

from app.converter import DEFAULT_MAX_PX, MAX_PX, UNIT_NAMES, ConversionError, _extents, _read
from app.scan import SENSITIVITIES, WORK_SIDE_PX, Deadline, close_doors, find_rooms, to_original

# Toleransi pelurusan busur, dalam piksel gambar denah.
FLATTEN_PX = 0.5
MAX_OBJECTS = 5000
MAX_POINTS = 2000
TIME_LIMIT_S = 30.0
# Garis dinding yang digambar untuk mencari ruang; tipis agar ruang kecil tetap terbuka.
WALL_PX = 3
# Bukaan pintu di garis dinding ditutup agar ruang terpisah; koridor lebih lebar dari ini.
DOOR_GAP_M = 1.0
# Tanpa satuan berkas, hanya celah sambungan yang tidak tepat yang ditutup.
FALLBACK_GAP_PX = 6
MAX_BLOCK_DEPTH = 8


def _expand(entities, depth: int = 0):
    """Isi blok (INSERT) ikut dibaca: dinding sering digambar sebagai blok berulang."""
    for entity in entities:
        if entity.dxftype() == "INSERT" and depth < MAX_BLOCK_DEPTH:
            try:
                yield from _expand(entity.virtual_entities(), depth + 1)
            except (ValueError, TypeError):
                continue
        else:
            yield entity


def _paths(entities, flatten: float):
    for entity in _expand(entities):
        try:
            shape = ezpath.make_path(entity)
        except (TypeError, ValueError):
            continue
        for sub in shape.sub_paths() if shape.has_sub_paths else [shape]:
            points = [(p.x, p.y) for p in sub.flattening(flatten)]
            if len(points) >= 2:
                yield points, sub.is_closed or _same(points[0], points[-1])


def _same(a: tuple[float, float], b: tuple[float, float]) -> bool:
    return math.isclose(a[0], b[0], abs_tol=1e-9) and math.isclose(a[1], b[1], abs_tol=1e-9)


def _limit(items: list, what: str) -> list:
    if len(items) > MAX_OBJECTS:
        raise ConversionError("too_many", f"Lebih dari {MAX_OBJECTS} {what}. Pilih layer yang lebih sedikit.")
    return items


def rooms_from_walls(
    walls: list[list[list[float]]], width: int, height: int, gap_px: float | None, deadline: Deadline
) -> list[dict]:
    """Daerah tertutup di antara garis dinding, memakai pencari ruang hasil scan.

    `gap_px`: lebar bukaan pintu dalam piksel gambar denah, atau `None` bila satuan tidak diketahui.
    """
    scale = min(1.0, WORK_SIDE_PX / max(width, height))
    margin = 4
    mask = np.zeros((round(height * scale) + 2 * margin, round(width * scale) + 2 * margin), dtype=np.uint8)
    for points in walls:
        line = np.array([[x * scale + margin, y * scale + margin] for x, y in points], dtype=np.int32)
        cv2.polylines(mask, [line], False, 255, WALL_PX)
    deadline.check()
    gap = FALLBACK_GAP_PX if gap_px is None else max(FALLBACK_GAP_PX, round(gap_px * scale) + WALL_PX)
    closed = close_doors(mask, gap)
    rooms = find_rooms(closed, WALL_PX / 2, SENSITIVITIES["medium"], deadline)
    for room in rooms:
        room["points"] = room["points"] - margin
    return to_original(rooms, scale)


def extract_vectors(
    data: bytes,
    frame_layers: list[str],
    wall_layers: list[str],
    room_layers: list[str],
    max_px: int = DEFAULT_MAX_PX,
    time_limit: float = TIME_LIMIT_S,
) -> dict:
    if not frame_layers:
        raise ConversionError("no_layers", "Layer gambar denah tidak diketahui.")
    if not wall_layers and not room_layers:
        raise ConversionError("no_layers", "Pilih minimal satu layer dinding atau ruang.")
    deadline = Deadline(time_limit)
    max_px = max(256, min(max_px, MAX_PX))
    doc = _read(data)
    msp = doc.modelspace()
    frame = set(frame_layers)
    # Bingkai sama persis dengan `render_svg` agar piksel vektor jatuh di piksel gambar denah.
    extents = _extents([entity for entity in msp if entity.dxf.layer in frame])
    if extents is None or extents[2] <= extents[0] or extents[3] <= extents[1]:
        raise ConversionError("empty_layers", "Layer gambar denah tidak berisi gambar.")
    min_x, _, _, max_y = extents
    scale = max_px / max(extents[2] - extents[0], extents[3] - extents[1])
    width_px = max(1, round((extents[2] - extents[0]) * scale))
    height_px = max(1, round((extents[3] - extents[1]) * scale))
    flatten = FLATTEN_PX / scale

    def to_px(points: list[tuple[float, float]]) -> list[list[float]]:
        return [[round((x - min_x) * scale, 1), round((max_y - y) * scale, 1)] for x, y in points]

    walls_set, rooms_set = set(wall_layers), set(room_layers)
    walls: list[list[list[float]]] = []
    rooms: list[dict] = []
    for points, closed in _paths((e for e in msp if e.dxf.layer in walls_set), flatten):
        if len(points) <= MAX_POINTS:
            walls.append(to_px(points))
    deadline.check()
    for points, closed in _paths((e for e in msp if e.dxf.layer in rooms_set), flatten):
        ring = points[:-1] if _same(points[0], points[-1]) else points
        if closed and 3 <= len(ring) <= MAX_POINTS:
            rooms.append({"points": to_px(ring), "confidence": 1.0})
    _limit(walls, "dinding")
    if not room_layers:
        meters_per_unit = units.conversion_factor(doc.units, units.M) if doc.units in UNIT_NAMES else None
        gap_px = DOOR_GAP_M / meters_per_unit * scale if meters_per_unit else None
        rooms = rooms_from_walls(walls, width_px, height_px, gap_px, deadline)
    _limit(rooms, "ruang")
    return {
        "widthPx": width_px,
        "heightPx": height_px,
        "rooms": rooms,
        "walls": [{"points": points, "confidence": 1.0} for points in walls],
    }
