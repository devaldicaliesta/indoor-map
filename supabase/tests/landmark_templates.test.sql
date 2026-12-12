-- Template instruksi landmark (T-541): venue baru dan venue lama punya teks bawaannya.
begin;
create extension if not exists pgtap with schema extensions;

select plan(3);

insert into public.venues (id, name) values ('a5410000-0000-4000-8000-00000000000a', 'Venue Uji Landmark');

select is(
  (select text_id || ' | ' || text_en from public.instruction_templates
   where venue_id = 'a5410000-0000-4000-8000-00000000000a' and action = 'landmark'),
  'setelah {landmark} | after {landmark}',
  'Venue baru mendapat template landmark bawaan'
);
select is(
  (select count(*)::int from public.instruction_templates
   where venue_id = 'a5410000-0000-4000-8000-00000000000a'),
  16, 'Venue baru punya template untuk ke-16 aksi'
);
select is(
  (select count(*)::int from public.venues v
   where not exists (select 1 from public.instruction_templates t
                     where t.venue_id = v.id and t.action = 'landmark')),
  0, 'Semua venue punya template landmark'
);

select * from finish();
rollback;
