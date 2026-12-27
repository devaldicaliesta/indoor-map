import json
import sys
from pathlib import Path

import cv2
import numpy as np
import zxingcpp

DPI = 600
PX_MM = DPI / 25.4
CARD = (105.0, 148.0)
HFOV = 69.0
SUPER = 3
FRAMES = {"video-1080p": (1920, 1080), "foto-12mp": (4032, 3024)}

rng = np.random.default_rng(212)


def camera(card, frame, distance, yaw, pitch):
    width, height = FRAMES[frame]
    w, h = width * SUPER, height * SUPER
    f = w / 2 / np.tan(np.radians(HFOV / 2))
    ry, rx = np.radians(yaw), np.radians(pitch)
    rot = np.array([[np.cos(ry), 0, np.sin(ry)], [0, 1, 0], [-np.sin(ry), 0, np.cos(ry)]]) @ np.array(
        [[1, 0, 0], [0, np.cos(rx), -np.sin(rx)], [0, np.sin(rx), np.cos(rx)]]
    )
    cw, ch = CARD
    corners = np.array([[-cw / 2, -ch / 2, 0], [cw / 2, -ch / 2, 0], [cw / 2, ch / 2, 0], [-cw / 2, ch / 2, 0]])
    world = corners @ rot.T + [0, 0, distance]
    image = np.stack([f * world[:, 0] / world[:, 2] + w / 2, f * world[:, 1] / world[:, 2] + h / 2], 1)
    src = np.array([[0, 0], [card.shape[1], 0], [card.shape[1], card.shape[0]], [0, card.shape[0]]], np.float32)
    lo = np.maximum(image.min(0) - 60 * SUPER, 0).astype(int) // SUPER * SUPER
    hi = np.minimum(image.max(0) + 60 * SUPER, [w, h]).astype(int) // SUPER * SUPER
    m = np.array([[1, 0, -lo[0]], [0, 1, -lo[1]], [0, 0, 1]], float) @ cv2.getPerspectiveTransform(src, image.astype(np.float32))
    scale = np.linalg.norm(image[1] - image[0]) / card.shape[1]
    source = cv2.GaussianBlur(card, (0, 0), max(0.35 / scale, 0.01)) if scale < 1 else card
    big = cv2.warpPerspective(source, m, tuple(int(v) for v in hi - lo), flags=cv2.INTER_LINEAR, borderValue=176)
    return cv2.resize(big, None, fx=1 / SUPER, fy=1 / SUPER, interpolation=cv2.INTER_AREA)


def degrade(img, blur=0.7, motion=0, light=1.0, noise=2.0, glare=False, quality=85):
    out = img.astype(np.float32)
    out = cv2.GaussianBlur(out, (0, 0), blur)
    if motion:
        kernel = np.zeros((motion, motion), np.float32)
        kernel[motion // 2] = 1 / motion
        out = cv2.filter2D(out, -1, kernel)
    out = 12 + out * light * 0.9
    if glare:
        yy, xx = np.mgrid[0 : out.shape[0], 0 : out.shape[1]]
        cy, cx = out.shape[0] * 0.42, out.shape[1] * 0.62
        spot = np.exp(-(((xx - cx) / (0.13 * out.shape[1])) ** 2 + ((yy - cy) / (0.08 * out.shape[0])) ** 2))
        out = out + 230 * spot
    out = out + rng.normal(0, noise, out.shape)
    ok, data = cv2.imencode(".jpg", np.clip(out, 0, 255).astype(np.uint8), [cv2.IMWRITE_JPEG_QUALITY, quality])
    return cv2.imdecode(data, cv2.IMREAD_GRAYSCALE)


SCENES = []
for frame in FRAMES:
    for distance in (150, 300, 500, 750, 1000, 1250, 1500, 2000, 2500, 3000):
        SCENES.append((f"jarak-{distance}", frame, distance, 0, 0, {}))
    for yaw in (30, 45, 60, 70):
        SCENES.append((f"miring-{yaw}", frame, 400, yaw, 0, {}))
    SCENES.append(("miring-45-atas-20", frame, 400, 45, 20, {}))
    SCENES.append(("redup", frame, 400, 15, 10, {"light": 0.22, "noise": 9.0}))
    SCENES.append(("sangat-redup", frame, 400, 15, 10, {"light": 0.1, "noise": 9.0}))
    SCENES.append(("goyang", frame, 400, 10, 0, {"motion": 7}))
    SCENES.append(("tidak-fokus", frame, 400, 10, 0, {"blur": 2.5}))
    SCENES.append(("pantulan-lampu", frame, 400, 10, 0, {"glare": True}))

source, target = Path(sys.argv[1]), Path(sys.argv[2])
target.mkdir(parents=True, exist_ok=True)
results = {}
for name in ("pendek", "panjang"):
    card = cv2.imread(str(source / f"{name}.png"), cv2.IMREAD_GRAYSCALE)
    expected = (source / f"{name}.txt").read_text().strip()
    card = cv2.GaussianBlur(cv2.erode(card, np.ones((3, 3), np.uint8)), (0, 0), 1.2)
    card = (30 + card.astype(np.float32) / 255 * 205).astype(np.uint8)
    for scene, frame, distance, yaw, pitch, options in SCENES:
        img = degrade(camera(card, frame, distance, yaw, pitch), **options)
        key = f"{name}__{frame}__{scene}"
        cv2.imwrite(str(target / f"{key}.png"), img)
        zx = [b.text for b in zxingcpp.read_barcodes(img, formats=zxingcpp.BarcodeFormat.QRCode)]
        cv, *_ = cv2.QRCodeDetector().detectAndDecode(img)
        results[key] = {"expected": expected, "zxing": expected in zx, "opencv": cv == expected}
(target / "hasil-linux.json").write_text(json.dumps(results, indent=1))
print(len(results), "gambar; zxing", sum(r["zxing"] for r in results.values()), "opencv", sum(r["opencv"] for r in results.values()))
