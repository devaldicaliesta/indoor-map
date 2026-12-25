# T-549 · Scan denah dengan model AI — hasil pemeriksaan lisensi

**Hasil: tidak ada model yang lolos. Sesuai keputusan pemilik 2026-10-06, T-549 ditunda dan scan
tahap 1 (T-548, OpenCV) tetap dipakai.**

Syarat (keputusan 2026-10-06): bobot **dan** dataset latih berlisensi terbuka yang mengizinkan
pemakaian komersial, gratis, bisa jalan di CPU server klien, tanpa melatih sendiri.

Diperiksa 2026-12-25 setelah pemilik membuka akses ke huggingface.co, zenodo.org, dan arxiv.org:
pencarian Hugging Face `floorplan`, `floor-plan`, `floor plan`, `floorplan-segmentation` (105 model;
hampir semua generator gambar, bukan segmentasi) dan pencarian Zenodo.

| Kandidat | Jenis | Lisensi bobot | Data latih | Lolos |
| --- | --- | --- | --- | --- |
| `hallelu/floorplan-segmentation` (HF) | segmentasi dinding/pintu/jendela/ruang | MIT | CubiCasa5K (CC BY-NC-SA 4.0, Zenodo 2613548) | Tidak: data non-komersial |
| Zenodo 22169669 "Room-Connectivity Graphs from Floor-Plan Images" | detektor bukaan, segmentasi ruang dan dinding | CC BY 4.0 | CubiCasa5K; rilis itu sendiri menyatakan korpusnya CC BY-NC | Tidak: data non-komersial |
| `Patnev71/segformer-b0-finetuned-floorplan` (HF) | segmentasi | "other" | Basis `nvidia/mit-b0` berlisensi NVIDIA SegFormer (non-komersial); dataset `patnev71/floorplan` tidak bisa dibuka | Tidak |
| `Hyunwoo1605/mask2former-floorplan-instance-segmentation` (+ `-2`) (HF) | segmentasi instans | tidak dicantumkan | tidak dicantumkan; basis Mask2Former Cityscapes (dataset non-komersial) | Tidak: lisensi dan data tidak jelas |
| `Patnev71/floorplanv2`…`v40` (HF) | tidak dijelaskan | "More Information Needed" | tidak dicantumkan | Tidak |
| `sanya94/detectron2_floor_plan` (HF) | — | — | repositori kosong | Tidak |
| `OsamaMo/2dplan2strct` (temuan 2026-12-22) | segmentasi | riset non-komersial | — | Tidak |
| CubiCasa5k-ScanShift (Zenodo 18890484) | dataset | CC BY-NC 4.0 | — | Tidak (dan bukan model) |
| ResPlan, Aurinkolahti Helsinki (Zenodo 19894248) | dataset CC BY 4.0 | — | — | Bukan model; melatih sendiri di luar keputusan pemilik |

Catatan: dataset denah berlisensi komersial memang ada (ResPlan, set Helsinki), jadi T-549 bisa
dibuka lagi bila pemilik mengizinkan melatih model sendiri, atau bila muncul model yang dilatih
dengan data seperti itu. Tanpa itu, TC-MPX-12 dan 13 tidak dijalankan.
