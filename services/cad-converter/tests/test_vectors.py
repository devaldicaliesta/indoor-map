import io
import unittest

import ezdxf

from app.converter import ConversionError, render_svg
from app.vectors import extract_vectors
from tests.sample import sample_dxf

# sample_dxf: lantai 20 × 10 m (mm), sekat di x = 10 m, furnitur sampai x = 26 m.
FRAME = ["DINDING", "PINTU", "FURNITUR"]


def bbox(points):
    xs = [p[0] for p in points]
    ys = [p[1] for p in points]
    return min(xs), min(ys), max(xs), max(ys)


def with_room_layer() -> bytes:
    doc = ezdxf.read(io.StringIO(sample_dxf().decode("utf-8")))
    doc.layers.add("RUANG")
    doc.modelspace().add_lwpolyline(
        [(0, 0), (10000, 0), (10000, 10000), (0, 10000)], close=True, dxfattribs={"layer": "RUANG"}
    )
    stream = io.StringIO()
    doc.write(stream)
    return stream.getvalue().encode("utf-8")


class VectorTest(unittest.TestCase):
    def test_frame_matches_rendered_floor_plan(self):
        result = extract_vectors(sample_dxf(), FRAME, ["DINDING"], [], max_px=1000)
        rendered = render_svg(sample_dxf(), FRAME, max_px=1000)
        self.assertEqual((result["widthPx"], result["heightPx"]), (rendered["widthPx"], rendered["heightPx"]))

    def test_walls_in_pixels_with_y_down(self):
        result = extract_vectors(sample_dxf(), FRAME, ["DINDING"], [], max_px=2600)
        # Skala 0,1 px/mm; sumbu y gambar ke bawah dari batas atas bingkai (y = 10 m).
        self.assertIn([[1000.0, 1000.0], [1000.0, 0.0]], [w["points"] for w in result["walls"]])
        outline = next(w for w in result["walls"] if len(w["points"]) == 5)
        self.assertEqual(bbox(outline["points"]), (0.0, 0.0, 2000.0, 1000.0))
        self.assertTrue(all(w["confidence"] == 1.0 for w in result["walls"]))

    def test_rooms_from_closed_walls(self):
        result = extract_vectors(sample_dxf(), FRAME, ["DINDING"], [], max_px=2600)
        boxes = sorted(bbox(r["points"]) for r in result["rooms"])
        self.assertEqual(len(boxes), 2)
        for box, (left, right) in zip(boxes, [(0, 1000), (1000, 2000)], strict=True):
            for got, want in zip(box, (left, 0, right, 1000), strict=True):
                self.assertLessEqual(abs(got - want), 10, boxes)

    def test_rooms_from_room_layer_are_exact(self):
        result = extract_vectors(with_room_layer(), FRAME, ["DINDING"], ["RUANG"], max_px=2600)
        self.assertEqual(len(result["rooms"]), 1)
        room = result["rooms"][0]
        self.assertEqual(room["points"], [[0.0, 1000.0], [1000.0, 1000.0], [1000.0, 0.0], [0.0, 0.0]])
        self.assertEqual(room["confidence"], 1.0)

    def test_requires_layers(self):
        with self.assertRaises(ConversionError) as caught:
            extract_vectors(sample_dxf(), FRAME, [], [])
        self.assertEqual(caught.exception.code, "no_layers")
        with self.assertRaises(ConversionError) as caught:
            extract_vectors(sample_dxf(), ["TIDAK-ADA"], ["DINDING"], [])
        self.assertEqual(caught.exception.code, "empty_layers")


def plan_with_doors_and_block() -> bytes:
    """20 × 10 m (mm): keliling, sekat dengan bukaan pintu 90 cm, dan sekat kedua sebagai blok."""
    doc = ezdxf.new(units=ezdxf.units.MM)
    doc.layers.add("DINDING")
    msp = doc.modelspace()
    msp.add_lwpolyline(
        [(0, 0), (20000, 0), (20000, 10000), (0, 10000)], close=True, dxfattribs={"layer": "DINDING"}
    )
    # Sekat x = 7 m dengan pintu 4,0–4,9 m.
    msp.add_line((7000, 0), (7000, 4000), dxfattribs={"layer": "DINDING"})
    msp.add_line((7000, 4900), (7000, 10000), dxfattribs={"layer": "DINDING"})
    block = doc.blocks.new("SEKAT")
    block.add_line((0, 0), (0, 10000))
    msp.add_blockref("SEKAT", (14000, 0), dxfattribs={"layer": "DINDING"})
    stream = io.StringIO()
    doc.write(stream)
    return stream.getvalue().encode("utf-8")


class DoorAndBlockTest(unittest.TestCase):
    def test_door_gap_closed_and_block_walls_read(self):
        result = extract_vectors(plan_with_doors_and_block(), ["DINDING"], ["DINDING"], [], max_px=2000)
        # Sekat dari blok ikut menjadi dinding (x = 14 m → 1400 px).
        self.assertIn([[1400.0, 1000.0], [1400.0, 0.0]], [w["points"] for w in result["walls"]])
        boxes = sorted(bbox(r["points"]) for r in result["rooms"])
        self.assertEqual(len(boxes), 3, boxes)
        for box, (left, right) in zip(boxes, [(0, 700), (700, 1400), (1400, 2000)], strict=True):
            self.assertLessEqual(abs(box[0] - left), 10, boxes)
            self.assertLessEqual(abs(box[2] - right), 10, boxes)
