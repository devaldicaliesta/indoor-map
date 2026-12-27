import { crc32, deflateSync, inflateSync } from 'node:zlib';

export interface Area {
  left: number;
  top: number;
  right: number;
  bottom: number;
}

function paeth(left: number, up: number, corner: number) {
  const guess = left + up - corner;
  const toLeft = Math.abs(guess - left);
  const toUp = Math.abs(guess - up);
  const toCorner = Math.abs(guess - corner);
  if (toLeft <= toUp && toLeft <= toCorner) return left;
  return toUp <= toCorner ? up : corner;
}

export function decodePng(png: Buffer) {
  const data: Buffer[] = [];
  let width = 0;
  let height = 0;
  let channels = 4;
  for (let at = 8; at < png.length; at += png.readUInt32BE(at) + 12) {
    const type = png.toString('latin1', at + 4, at + 8);
    const chunk = png.subarray(at + 8, at + 8 + png.readUInt32BE(at));
    if (type === 'IDAT') data.push(chunk);
    if (type !== 'IHDR') continue;
    width = chunk.readUInt32BE(0);
    height = chunk.readUInt32BE(4);
    const color = chunk.readUInt8(9);
    if (chunk.readUInt8(8) !== 8 || chunk.readUInt8(12) !== 0 || (color !== 2 && color !== 6)) {
      throw new Error('Hanya PNG 8 bit RGB atau RGBA tanpa interlace yang didukung');
    }
    channels = color === 6 ? 4 : 3;
  }
  const raw = inflateSync(Buffer.concat(data));
  const stride = width * channels;
  const pixels = Buffer.alloc(stride * height);
  for (let y = 0; y < height; y++) {
    const row = y * (stride + 1);
    const filter = raw.readUInt8(row);
    for (let x = 0; x < stride; x++) {
      const at = y * stride + x;
      const left = x >= channels ? (pixels[at - channels] ?? 0) : 0;
      const up = y > 0 ? (pixels[at - stride] ?? 0) : 0;
      const corner = x >= channels && y > 0 ? (pixels[at - stride - channels] ?? 0) : 0;
      const guess = [0, left, up, (left + up) >> 1, paeth(left, up, corner)][filter] ?? 0;
      pixels[at] = ((raw[row + 1 + x] ?? 0) + guess) & 255;
    }
  }
  return { width, height, channels, pixels };
}

export function drawnShare(png: Buffer, area: Area) {
  const { width, height, channels, pixels } = decodePng(png);
  const colors = new Map<number, number>();
  let total = 0;
  for (let y = Math.round(area.top * height); y < Math.round(area.bottom * height); y++) {
    for (let x = Math.round(area.left * width); x < Math.round(area.right * width); x++) {
      const color = pixels.readUIntBE((y * width + x) * channels, 3);
      colors.set(color, (colors.get(color) ?? 0) + 1);
      total++;
    }
  }
  return total ? 1 - Math.max(...colors.values()) / total : 0;
}

export function blueShare(png: Buffer) {
  const { width, height, channels, pixels } = decodePng(png);
  let blue = 0;
  for (let at = 0; at < pixels.length; at += channels) {
    const [red = 0, green = 0, value = 0] = pixels.subarray(at, at + 3);
    if (value > 200 && red < 80 && green < 80) blue++;
  }
  return blue / (width * height);
}

function chunk(type: string, data: Buffer) {
  const body = Buffer.concat([Buffer.from(type, 'latin1'), data]);
  const length = Buffer.alloc(4);
  length.writeUInt32BE(data.length);
  const checksum = Buffer.alloc(4);
  checksum.writeUInt32BE(crc32(body));
  return Buffer.concat([length, body, checksum]);
}

export function encodePng(width: number, height: number, rgb: Buffer) {
  if (!width || !height || rgb.length !== width * height * 3) {
    throw new Error(`Piksel tidak lengkap: ${width} × ${height}, ${rgb.length} byte`);
  }
  const header = Buffer.alloc(13);
  header.writeUInt32BE(width, 0);
  header.writeUInt32BE(height, 4);
  header.set([8, 2, 0, 0, 0], 8);
  const rows = Buffer.alloc((width * 3 + 1) * height);
  for (let y = 0; y < height; y++) {
    rgb.copy(rows, y * (width * 3 + 1) + 1, y * width * 3, (y + 1) * width * 3);
  }
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk('IHDR', header),
    chunk('IDAT', deflateSync(rows)),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}
