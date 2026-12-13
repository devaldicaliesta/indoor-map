-- Label istilah per venue (T-533): bentuk kolom dan isi awal dari template.
begin;
create extension if not exists pgtap with schema extensions;

select plan(6);

insert into auth.users (id, email) values
  ('e5330000-0000-4000-8000-000000000001', 'ad@labels.test');
insert into public.profiles (user_id, full_name, email, role) values
  ('e5330000-0000-4000-8000-000000000001', 'AD', 'ad@labels.test', 'admin');
insert into public.venues (id, name) values
  ('a5330000-0000-4000-8000-000000000001', 'Venue Label A'),
  ('a5330000-0000-4000-8000-000000000002', 'Venue Label B');

select is(
  (select labels from public.display_settings where venue_id = 'a5330000-0000-4000-8000-000000000001'),
  '{}'::jsonb, 'Venue baru memakai istilah bawaan'
);
select throws_ok(
  $$ update public.display_settings set labels = '[]' where venue_id = 'a5330000-0000-4000-8000-000000000001' $$,
  '23514', null, 'Label harus objek'
);
select throws_ok(
  $$ update public.display_settings
     set labels = jsonb_build_object('location', jsonb_build_object('id', repeat('x', 3000)))
     where venue_id = 'a5330000-0000-4000-8000-000000000001' $$,
  '23514', null, 'Label berukuran besar ditolak'
);

create function pg_temp.as_user(p_id uuid) returns void
language sql as $$
  select set_config('request.jwt.claims', json_build_object('sub', p_id, 'role', 'authenticated')::text, true)
$$;
set local role authenticated;
select pg_temp.as_user('e5330000-0000-4000-8000-000000000001');

-- B sudah diatur Admin; template tidak menimpanya.
update public.display_settings set labels = '{"event": {"id": "Agenda"}}'
where venue_id = 'a5330000-0000-4000-8000-000000000002';

select lives_ok(
  $$ select public.apply_template('a5330000-0000-4000-8000-000000000001', 'hospital',
       '{"locationTypes": [{"name": "Poli", "icon": null, "color": null, "fields": [], "categories": []}],
         "facilityTypes": [], "aliases": [],
         "labels": {"location": {"id": "Poli & Ruangan", "en": "Clinics & Rooms"}}}') $$,
  'Template rumah sakit diterapkan'
);
select is(
  (select labels from public.display_settings where venue_id = 'a5330000-0000-4000-8000-000000000001'),
  '{"location": {"id": "Poli & Ruangan", "en": "Clinics & Rooms"}}'::jsonb,
  'Template mengisi istilah awal venue'
);
select public.apply_template('a5330000-0000-4000-8000-000000000002', 'hospital',
  '{"locationTypes": [{"name": "Poli", "icon": null, "color": null, "fields": [], "categories": []}],
    "facilityTypes": [], "aliases": [], "labels": {"location": {"id": "Poli & Ruangan"}}}');
select is(
  (select labels from public.display_settings where venue_id = 'a5330000-0000-4000-8000-000000000002'),
  '{"event": {"id": "Agenda"}}'::jsonb,
  'Label yang sudah diatur Admin tidak ditimpa template'
);

select * from finish();
rollback;
