-- Pintu masuk venue (T-546): kolom `display_settings.entrances` hanya menerima larik kecil.
begin;
create extension if not exists pgtap with schema extensions;

select plan(4);

insert into public.venues (id, name) values ('a5460000-0000-4000-8000-00000000000a', 'Venue Uji Pintu');

select is(
  (select entrances from public.display_settings
   where venue_id = 'a5460000-0000-4000-8000-00000000000a'),
  '[]'::jsonb,
  'Venue baru belum punya pintu masuk'
);
select lives_ok(
  $$update public.display_settings
    set entrances = '[{"kind":"entrance","name":"Lobi Utama","coordinates":[106.8272,-6.1754]}]'
    where venue_id = 'a5460000-0000-4000-8000-00000000000a'$$,
  'Daftar pintu masuk tersimpan'
);
select throws_ok(
  $$update public.display_settings set entrances = '{"kind":"entrance"}'
    where venue_id = 'a5460000-0000-4000-8000-00000000000a'$$,
  '23514', null, 'Bukan larik ditolak'
);
select throws_ok(
  $$update public.display_settings
    set entrances = (select jsonb_agg('{"kind":"entrance","name":"x","coordinates":[0,0]}'::jsonb)
                     from generate_series(1, 21))
    where venue_id = 'a5460000-0000-4000-8000-00000000000a'$$,
  '23514', null, 'Lebih dari 20 titik ditolak'
);

select * from finish();
rollback;
