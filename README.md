<p align="center">
  <img src="packages/ui/src/brand/panduarah-logo.svg" alt="PanduArah" width="260">
</p>

<h3 align="center">Indoor Navigation untuk semua jenis gedung</h3>

<p align="center">
  Peta dan navigasi dalam gedung untuk rumah sakit, kampus, perkantoran, bandara, pabrik, dan pusat perbelanjaan.<br>
  Dipasang on-premise di server klien, hak pakai lewat lisensi berlangganan.
</p>

<p align="center">
  <a href="https://github.com/devaldicaliesta/indoor-map/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/devaldicaliesta/indoor-map/actions/workflows/ci.yml/badge.svg?branch=develop"></a>
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-7-3178C6?logo=typescript&logoColor=white">
  <img alt="React" src="https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white">
  <img alt="Vite" src="https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white">
  <img alt="MapLibre" src="https://img.shields.io/badge/MapLibre_GL-6-396CB2">
  <img alt="Supabase" src="https://img.shields.io/badge/Supabase-Postgres_+_PostGIS-3FCF8E?logo=supabase&logoColor=white">
</p>

<p align="center">
  <a href="https://panduarah.my.id"><b>🌐 panduarah.my.id</b></a> ·
  <a href="docs/PROGRESS.md"><b>📋 Progress</b></a> ·
  <a href="docs/00-README.md"><b>📚 Playbook</b></a> ·
  <a href="docs/23-trial-hosting.md"><b>🧪 PRD Trial Hosting</b></a>
</p>

<p align="center">
  <a href="https://youtu.be/pSLm7RZvioE"><b>🎬 Video demo</b></a> ·
  <a href="https://drive.google.com/drive/folders/1fAwisU3IpBYeNKnXQmyUKZD4KD9qyPXW?usp=sharing"><b>🎞️ Pitch deck</b></a> ·
  <a href="https://drive.google.com/file/d/1dddGov9Tze6_D4WmzuM0Ql6P9N-5iVlS/view?usp=sharing"><b>🎥 Video tur teknis</b></a> ·
  <a href="HACKATHON.md"><b>🏆 Submission hackathon</b></a>
</p>

---

## 📊 Dashboard status

> Ringkasan dari [`docs/PROGRESS.md`](docs/PROGRESS.md), per **13 Desember 2026**. Rincian setiap task ada di sana.

| | |
| --- | --- |
| 📈 **Progres proyek** | **97%** — 171 dari 177 task sudah dibangun (146 selesai, 25 review) |
| 🚀 **Rilis aktif** | F2.1 Siap jual |
| 🔵 **Sedang dikerjakan** | — |
| ⏭️ **Task berikutnya** | — (tidak ada task siap; sisanya menunggu pihak luar) |
| 🧪 **Menunggu review** | F2.5 Penyempurnaan (T-533, T-534, T-536, T-541–T-543, T-545–T-547), rilis dan operasional (T-596a/b, T-601b, T-604–T-607), SSO Admin (T-592b), Info Point (T-555, T-561, T-563), serta T-521, T-535, T-595a |
| ⏸️ **Menunggu pihak luar** | T-513 (HP Android sungguhan), T-523 dan T-562 (Windows), T-549 (model AI berlisensi komersial), T-595 (induk sub-task Vendor Portal), T-603b (pentest pihak ketiga) |

| Rilis | Isi | Progres | Task |
| --- | --- | --- | --- |
| **R0** Fondasi | Monorepo, skema, auth, layout | `████████████████████` 100% | 13 · ✅ |
| **R1** Inti peta | Editor peta multi-gedung, jelajah Visitor | `████████████████████` 100% | 20 · ✅ |
| **R2** Navigasi | Graf rute, konektor, rute aksesibel, QR | `████████████████████` 100% | 17 · ✅ |
| **R3** Operasional | Template, import, publish berversi | `████████████████████` 100% | 14 · ✅ |
| **V** Visitor komersial | Tampilan Visitor bergaya peta indoor | `████████████████████` 100% | 8 · ✅ |
| **R4** Komersial | Lisensi, kuota, Info Point, paket instalasi | `████████████████████` 100% | 13 · ✅ |
| **F2** Fase 2 | Siap jual, keamanan, fitur pembeda | `██████████████████░░` 92% | 78 · ✅ 47 · 🟡 25 · ⚪ 6 |
| **F2-K** Trial hosting | Trial otomatis di Supabase + Cloudflare | `████████████████████` 100% | 14 · ✅ |
| **Total** | Semua rilis | `███████████████████░` 97% | 177 · ✅ 146 · 🟡 25 · ⚪ 6 |

**Keterangan status:** ✅ selesai · 🟡 review (sudah dibangun, menunggu review pemilik) · 🔵 dikerjakan · ⬜ siap (dependensi selesai) · ⚪ menunggu · 🔴 diblokir

Progres menghitung task yang sudah dibangun (`review` atau `selesai`).

---

## 🧩 Aplikasi

| | Aplikasi | Untuk siapa | Isi |
| --- | --- | --- | --- |
| 🛠️ | **Admin** `apps/admin` | Pengelola gedung | Editor peta, jalur navigasi, lokasi, titik asal, publish, pengguna, lisensi |
| 📱 | **Visitor** `apps/visitor` | Pengunjung (HP) | Cari lokasi, rute langkah demi langkah, peta 2D/3D, ID/EN |
| 🖥️ | **Info Point** `/ip/:code` | Layar sentuh di lobi | Mode dari Visitor, titik "Anda di sini" tetap |
| 🌐 | **Landing** `apps/landing` | Calon klien | Situs vendor, demo peta 3D, form trial. Bukan bagian paket klien |
| 🔐 | **Vendor** `apps/vendor` | Tim vendor | Dasbor trial ter-hosting, wajib 2FA. Bukan bagian paket klien |

## 🏗️ Arsitektur

```mermaid
flowchart LR
    subgraph Apps["Aplikasi (React + Vite)"]
        A[🛠️ Admin]
        V[📱 Visitor + Info Point]
        L[🌐 Landing]
    end

    subgraph Pkg["Paket bersama"]
        UI[ui<br/>komponen + token]
        MC[map-core<br/>MapLibre]
        D[data<br/>satu pintu ke Supabase]
        R[routing<br/>graf + A*]
        DM[domain<br/>tipe + validasi]
    end

    subgraph SB["Supabase"]
        PG[(Postgres + PostGIS<br/>RLS)]
        ST[Storage<br/>snapshot JSON]
        EF[Edge Functions<br/>publish, lisensi]
    end

    A --> UI & MC & D & R
    V --> UI & MC & R
    V -- baca snapshot --> ST
    D --> PG & EF
    MC & D & R --> DM
    EF --> ST
```

Aturan utamanya: komponen React tidak memanggil Supabase langsung (semua lewat `packages/data`), logika bisnis ada di `domain` dan `routing`, dan otorisasi selalu di server (RLS). Rincian di [`docs/03-arsitektur.md`](docs/03-arsitektur.md).

## 🌿 Alur branch

```mermaid
gitGraph
    commit id: "kode stabil"
    branch develop
    commit id: "task harian"
    branch feature/2fa-admin
    commit id: "T-592a"
    commit id: "T-592a lanjut"
    checkout develop
    merge feature/2fa-admin id: "PR fitur"
    checkout main
    merge develop id: "PR rilis"
    branch production
    commit id: "Cloudflare Pages"
```

| Branch | Fungsi | Diubah lewat |
| --- | --- | --- |
| 🟢 `production` | Versi yang live di Cloudflare Pages | Merge dari `main` saat rilis |
| 🔵 `main` | Kode stabil, CI hijau | PR dari `develop` |
| 🟣 `develop` | Pengembangan harian | Push langsung atau PR dari `feature/*` |
| 🟠 `feature/<nama>` | Fitur besar, mis. `feature/2fa-admin` | Push langsung, dihapus setelah digabung |

Aturan lengkap: [`docs/07-aturan-branch.md`](docs/07-aturan-branch.md).

## 🧰 Stack

| Lapisan | Teknologi |
| --- | --- |
| Monorepo | pnpm workspace + Turborepo |
| Frontend | React 19, Vite 8, TypeScript 7 (strict), Tailwind 4 + shadcn/ui, React Router, TanStack Query, Zustand |
| Peta | MapLibre GL JS 6, terra-draw (editor), `fill-extrusion` untuk 3D |
| Data | Supabase: Postgres + PostGIS, Auth, Storage, Edge Functions |
| Layanan | `services/cad-converter` (Python: DXF → gambar per layer, scan denah gambar, impor vektor DXF) |
| Kualitas | Vitest, pgTAP, Playwright, Biome, k6 (uji beban) |

## ▶️ Menjalankan

```bash
pnpm install
supabase start         # butuh Docker
pnpm db:reset          # seed + Super Admin admin@local.test
pnpm dev               # Admin :5173, Visitor :5174
pnpm dev:landing       # Landing :5175
pnpm dev:vendor        # Dasbor vendor :5176
pnpm check             # typecheck + lint + test (wajib hijau sebelum PR)
pnpm test:e2e          # Playwright
```

## 📁 Struktur

```
apps/        admin · visitor · landing · vendor
packages/    domain · routing · map-core · data · ui
supabase/    migrations (SQL) · functions (Edge Functions) · tests (pgTAP)
services/    cad-converter (Python)
deploy/      paket instalasi on-premise: build rilis vendor (image Docker jadi) dan skrip pasang di klien
e2e/         test Playwright + bukti screenshot per task
docs/        playbook, spesifikasi, PRD, progress
```

## 📚 Dokumen penting

| Dokumen | Isi |
| --- | --- |
| [`docs/00-README.md`](docs/00-README.md) | Peta playbook dan urutan baca |
| [`docs/PROGRESS.md`](docs/PROGRESS.md) | Status setiap task, keputusan, pertanyaan terbuka |
| [`docs/01-produk.md`](docs/01-produk.md) | Produk, pengguna, istilah, role |
| [`docs/03-arsitektur.md`](docs/03-arsitektur.md) | Arsitektur dan aturan paket |
| [`docs/23-trial-hosting.md`](docs/23-trial-hosting.md) | PRD dan arsitektur trial ter-hosting |
| [`deploy/README.md`](deploy/README.md) | Rilis vendor (image Docker jadi), instalasi on-premise dari arsip, ukuran server per jumlah pengunjung |
| [`docs/laporan-performa.md`](docs/laporan-performa.md) | Hasil uji performa dan uji beban (k6: normal, puncak, lonjakan, ketahanan 4 jam, titik batas) |
| [`docs/pelatihan/`](docs/pelatihan/) | Materi pelatihan klien per peran |
| [`CLAUDE.md`](CLAUDE.md) | Aturan kerja untuk agen AI |

Dengan Claude Code, satu task dikerjakan dengan `/kerjakan-task T-xxx`.

<p align="center"><sub>Logo resmi dan turunannya: <code>packages/ui/src/brand/</code> · sumber pemilik di <code>docs/brand/</code></sub></p>
