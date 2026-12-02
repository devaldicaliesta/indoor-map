-- T-561b: venue baru mewajibkan pairing Info Point (keputusan pemilik 2026-12-01). Venue yang
-- sudah ada tetap seperti sebelumnya (0081 mengisinya `false`) sampai Admin menyalakannya di
-- Titik Asal → Info Point. Dinyalakan bersama halaman perangkat agar tidak ada venue baru yang
-- terkunci sebelum Admin bisa membuat kode pairing.
alter table public.venues alter column info_point_pairing_required set default true;
