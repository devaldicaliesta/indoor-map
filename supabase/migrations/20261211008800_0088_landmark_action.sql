-- T-541: aksi instruksi `landmark`, teks tambahan langkah belok yang melewati landmark
-- ("Belok kiri" + "setelah {landmark}"). Nilai enum baru baru bisa dipakai setelah transaksi
-- yang menambahkannya selesai, jadi template bawaannya diisi di migrasi 0089.
alter type public.instruction_action add value if not exists 'landmark' after 'slight_right';
