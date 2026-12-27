import { deflateSync } from 'node:zlib';
import { describe, expect, it } from 'vitest';
import { blueShare, decodePng, drawnShare, encodePng } from '../src/png';

const chunk = (type: string, data: Buffer) => {
  const length = Buffer.alloc(4);
  length.writeUInt32BE(data.length);
  return Buffer.concat([length, Buffer.from(type, 'latin1'), data, Buffer.alloc(4)]);
};

function encode(width: number, rows: number[][]) {
  const header = Buffer.alloc(13);
  header.writeUInt32BE(width, 0);
  header.writeUInt32BE(rows.length, 4);
  header.set([8, 2, 0, 0, 0], 8);
  return Buffer.concat([
    Buffer.alloc(8),
    chunk('IHDR', header),
    chunk('IDAT', deflateSync(Buffer.from(rows.flat()))),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

const whole = { left: 0, top: 0, right: 1, bottom: 1 };

describe('foto peta', () => {
  it('membaca semua jenis filter PNG', () => {
    const png = encode(2, [
      [0, 10, 20, 30, 40, 50, 60],
      [1, 10, 20, 30, 30, 30, 30],
      [2, 0, 0, 0, 0, 0, 0],
      [3, 5, 10, 15, 15, 15, 15],
      [4, 0, 0, 0, 0, 0, 0],
    ]);
    const { pixels } = decodePng(png);
    const row = [10, 20, 30, 40, 50, 60];
    expect([...pixels]).toEqual([...row, ...row, ...row, ...row, ...row]);
  });

  it('peta kosong bernilai 0, peta bergambar di atasnya', () => {
    const blank = encode(2, [
      [0, 1, 1, 1, 1, 1, 1],
      [0, 1, 1, 1, 1, 1, 1],
    ]);
    const drawn = encode(2, [
      [0, 1, 1, 1, 9, 9, 9],
      [0, 1, 1, 1, 1, 1, 1],
    ]);
    expect(drawnShare(blank, whole)).toBe(0);
    expect(drawnShare(drawn, whole)).toBe(0.25);
  });

  it('piksel yang ditulis terbaca kembali, piksel kosong ditolak', () => {
    const rgb = Buffer.from([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
    const { width, height, pixels } = decodePng(encodePng(2, 2, rgb));
    expect([width, height, ...pixels]).toEqual([2, 2, ...rgb]);
    expect(() => encodePng(0, 0, Buffer.alloc(0))).toThrow('Piksel tidak lengkap');
  });

  it('bagian biru dihitung dari piksel segitiga pembanding', () => {
    const png = encode(2, [
      [0, 0, 0, 255, 255, 255, 255],
      [0, 40, 20, 240, 0, 0, 120],
    ]);
    expect(blueShare(png)).toBe(0.5);
  });
});
