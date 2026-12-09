import { describe, expect, it } from 'vitest';
import { articleLinks, articleTitle, parseInline, parseMarkdown, slugify } from './markdown';

describe('parseInline', () => {
  it('memisahkan teks, tebal, kode, dan tautan', () => {
    expect(parseInline('Klik **Simpan** di `Draft`, lihat [Publish](/help/publish).')).toEqual([
      { kind: 'text', text: 'Klik ' },
      { kind: 'strong', text: 'Simpan' },
      { kind: 'text', text: ' di ' },
      { kind: 'code', text: 'Draft' },
      { kind: 'text', text: ', lihat ' },
      { kind: 'link', text: 'Publish', href: '/help/publish' },
      { kind: 'text', text: '.' },
    ]);
  });

  it('HTML ditampilkan sebagai teks biasa', () => {
    expect(parseInline('<img src=x onerror=alert(1)>')).toEqual([
      { kind: 'text', text: '<img src=x onerror=alert(1)>' },
    ]);
  });
});

describe('parseMarkdown', () => {
  it('membaca judul, paragraf, daftar, dan catatan', () => {
    const blocks = parseMarkdown(
      [
        '# Venue',
        '',
        'Baris satu',
        'baris dua.',
        '',
        '## Langkah awal',
        '1. Buat venue',
        '2. Tambah gedung',
        '   dan lantai',
        '',
        '- Satu',
        '- Dua',
        '',
        '> Catatan **penting**',
        '> lanjutan',
      ].join('\n'),
    );
    expect(blocks).toEqual([
      { kind: 'heading', level: 1, id: 'venue', content: [{ kind: 'text', text: 'Venue' }] },
      { kind: 'paragraph', content: [{ kind: 'text', text: 'Baris satu baris dua.' }] },
      {
        kind: 'heading',
        level: 2,
        id: 'langkah-awal',
        content: [{ kind: 'text', text: 'Langkah awal' }],
      },
      {
        kind: 'list',
        ordered: true,
        items: [
          [{ kind: 'text', text: 'Buat venue' }],
          [{ kind: 'text', text: 'Tambah gedung dan lantai' }],
        ],
      },
      {
        kind: 'list',
        ordered: false,
        items: [[{ kind: 'text', text: 'Satu' }], [{ kind: 'text', text: 'Dua' }]],
      },
      {
        kind: 'note',
        content: [
          { kind: 'text', text: 'Catatan ' },
          { kind: 'strong', text: 'penting' },
          { kind: 'text', text: ' lanjutan' },
        ],
      },
    ]);
  });

  it('daftar langsung setelah paragraf memisahkan keduanya', () => {
    const blocks = parseMarkdown('Pilih salah satu:\n- A\n- B');
    expect(blocks.map((block) => block.kind)).toEqual(['paragraph', 'list']);
  });
});

describe('judul, jangkar, dan tautan artikel', () => {
  it('judul artikel dari judul tingkat 1 pertama', () => {
    expect(articleTitle(parseMarkdown('Pengantar\n\n# Lokasi\n\n# Lain'))).toBe('Lokasi');
    expect(articleTitle(parseMarkdown('## Tanpa judul utama'))).toBeNull();
  });

  it('jangkar judul tanpa tanda baca dan aksen', () => {
    expect(slugify('Kalibrasi skala & sudut (opsional)')).toBe('kalibrasi-skala-sudut-opsional');
    expect(slugify('Café 2D/3D')).toBe('cafe-2d3d');
  });

  it('mengumpulkan tautan dari paragraf dan daftar', () => {
    const blocks = parseMarkdown('Lihat [A](/help/a).\n\n- [B](/help/b#langkah)');
    expect(articleLinks(blocks)).toEqual(['/help/a', '/help/b#langkah']);
  });
});
