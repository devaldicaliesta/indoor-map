| Hasil | Langkah |
| --- | --- |
| OK | VM menyala, SSH tersambung |
| OK | 01-ubuntu |
| OK | 02-docker |
| OK | 03-ekstrak |
| OK | 04-pasang-tanpa-login: ditolak |
| OK | 04: tanpa login, tidak ada kontainer, volume, image aplikasi, jadwal, atau backup |
| OK | 04: installer menyebut docker login |
| OK | 05-login-salah: ditolak |
| OK | 06-pasang-setelah-login-salah: ditolak |
| OK | 06: password salah, server tetap kosong |
| OK | 07-login |
| OK | 08-pasang-dari-registry |
| OK | 09-akses-dari-host: Admin, Visitor, API terbuka dari host lewat HTTPS |
| OK | 10: web, functions, cad berjalan dari registry.panduarah.test:5000/panduarah versi 2026.12.0-vm.10 |
| OK | 11: digest image di VM sama dengan di registry |
| OK | 12-pembaruan-image-tidak-ada: ditolak |
| OK | 12: image tidak ada di registry, kontainer, .env, berkas rilis, dan backup tidak berubah |
| OK | 13-logout |
| OK | 14-pembaruan-tanpa-login: ditolak |
| OK | 14: tanpa login, kontainer, .env, berkas rilis, dan backup tidak berubah |
| OK | 15-akses-setelah-pembaruan-ditolak: Admin, Visitor, API terbuka dari host lewat HTTPS |
| OK | 17-pembaruan-dari-registry |
| OK | 18-akses-setelah-pembaruan: Admin, Visitor, API terbuka dari host lewat HTTPS |
| OK | 19: web, functions, cad berjalan dari registry.panduarah.test:5000/panduarah versi 2026.12.1-vm.10 |
| OK | 19: migrasi tambahan versi baru diterapkan |
| OK | 20-rollback |
| OK | 21-akses-setelah-rollback: Admin, Visitor, API terbuka dari host lewat HTTPS |
| OK | 21: kembali ke versi 2026.12.0-vm.10 |
