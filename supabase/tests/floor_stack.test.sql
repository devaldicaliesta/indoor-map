-- Lantai bertumpuk (T-545): kolom `display_settings.stack` hanya menerima objek kecil.
begin;
create extension if not exists pgtap with schema extensions;

select plan(3);

insert into public.venues (id, name) values ('a5450000-0000-4000-8000-00000000000a', 'Venue Uji Tumpuk');

select is(
  (select stack from public.display_settings
   where venue_id = 'a5450000-0000-4000-8000-00000000000a'),
  '{}'::jsonb,
  'Venue baru: lantai bertumpuk mati'
);
select throws_ok(
  $$update public.display_settings set stack = '[1]'
    where venue_id = 'a5450000-0000-4000-8000-00000000000a'$$,
  '23514', null, 'Bukan objek ditolak'
);
select throws_ok(
  $$update public.display_settings set stack = jsonb_build_object('x', repeat('a', 300))
    where venue_id = 'a5450000-0000-4000-8000-00000000000a'$$,
  '23514', null, 'Lebih dari 256 byte ditolak'
);

select * from finish();
rollback;
