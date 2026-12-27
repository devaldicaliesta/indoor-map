# Aturan branch

Struktur branch sejak 2026-12-27 (keputusan pemilik): `develop` dihapus karena semua PR sudah
langsung ke `main` dan isinya seluruhnya ada di `main`. Struktur sebelumnya berlaku sejak
2026-10-09, menggantikan aturan satu branch `claude/vibrant-davinci-uyrrka` yang dihapus
2026-10-12 setelah isinya dipindah ke `develop` (jejaknya disimpan sebagai tag `arsip/claude-vibrant-davinci-uyrrka`; begitu pula
`arsip/landing-publish`).

```
production   ← yang diterbitkan (Cloudflare Pages). Hanya diisi dari main
   ▲ merge saat rilis
main         ← kode stabil, CI hijau. Default branch GitHub
   ▲ PR
feature/<nama>   ← satu task, fitur besar, atau rangkaian task (mis. feature/trial-hosting)
```

| Branch | Isi | Siapa yang mengubah |
| --- | --- | --- |
| `production` | Versi yang sedang live di Cloudflare Pages (landing, nanti Admin dan Visitor hosting) | Hanya merge dari `main` saat rilis |
| `main` | Kode stabil yang sudah lolos `pnpm check` dan review | Hanya lewat PR dari `feature/<nama>` |
| `feature/<nama>` | Rangkaian task satu fitur (lihat tabel di bawah) | Agen; dihapus setelah digabung ke `main` |

Dokumen (`docs/`, `PROGRESS.md`, PRD) ikut di branch yang sama dengan kodenya, agar status task
selalu sinkron dengan kode.

## Branch fitur yang aktif

| Branch | Task | Dokumen |
| --- | --- | --- |
| — | Tidak ada (`feature/landing-redesign`, T-505 landing bergaya Mappedin, digabung ke `main` lewat PR #33 pada 2026-10-12) | — |

Task di luar daftar ini juga dikerjakan di `feature/<nama>` yang dibuat dari `main`.

## Wajib

- Sebelum mulai: `git fetch origin <branch>` lalu `git checkout -B <branch> origin/<branch>`
  (`<branch>` = branch fitur task itu; bila belum ada, buat dari `origin/main`).
- Commit dan push ke branch itu: `git push -u origin <branch>`.
- Sesi cloud yang otomatis berada di `claude/<nama-acak>`: pindahkan commit-nya ke branch yang
  benar (merge atau fast-forward), push ke sana, lalu hapus branch `claude/…` itu.
- Jangan push langsung ke `main` atau `production`.
- Satu task tetap satu rangkaian commit dengan pesan `T-xxx: ringkasan singkat`.
- PR dibuka hanya bila diminta: `feature/…` → `main`.
- Branch fitur yang sudah digabung dihapus, lalu barisnya dihapus dari tabel di atas.

## Rilis ke production

1. PR `feature/…` → `main`, CI hijau, merge.
2. Tunggu workflow CI, E2E, dan Security pada push ke `main` selesai hijau.
3. Actions → **Rilis production** → Run workflow (branch `main`). Workflow menolak bila salah satu
   dari tiga workflow itu belum hijau untuk commit `main` (commit graf graphify di atasnya dilewati), lalu fast-forward `production` ke
   `main`. Cadangan manual: `git checkout production && git merge --ff-only origin/main && git push origin production`.
4. Cloudflare Pages membangun ulang otomatis dari `production`.

## CI

| Workflow | Kapan | Isi |
| --- | --- | --- |
| CI (`ci.yml`) | PR, push `main`/`production` | `pnpm check`, `pnpm build`; job Database: pgTAP, `database.types.ts` sesuai migrasi, `pnpm test:integration` |
| E2E (`e2e.yml`) | PR (dilewati bila hanya dokumen), push `main`, manual | Playwright per proyek/shard; check ringkasan `E2E` |
| Security (`security.yml`) | PR, push, mingguan | pnpm audit, pip-audit, gitleaks, Trivy |
| Rilis production (`release.yml`) | manual dari `main` | fast-forward `production` |
| Graf graphify | push `main` | perbarui `graphify-out/` |

Versi action diperbarui Dependabot (`.github/dependabot.yml`, bulanan, PR ke `main`).
Required status check yang disarankan untuk `main`: `check`,
`Database (pgTAP, tipe, integrasi)`, `E2E`.
