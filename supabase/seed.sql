-- =====================================================================
-- seed.sql — data lokal untuk pengembangan dan pengujian
-- Jalankan lewat `pnpm db:reset` agar SEED_ADMIN_PASSWORD dari .env.local
-- diteruskan sebagai setting `seed.admin_password`. Tanpa password,
-- pengguna lokal tidak dibuat, tetapi venue contoh tetap dibuat.
-- =====================================================================

-- ---------------------------------------------------------------------
-- Lisensi dev: instance tetap agar lisensi bertanda tangan kunci dev
-- (`tools/license-cli/dev-keys/`) lolos verifikasi di setiap reset. Dibuat dengan:
--   license-cli issue --key tools/license-cli/dev-keys/license-private.pkcs8.b64
--     --client "Pengembangan Lokal" --plan dev --instance 00000000-0000-4000-8000-0000000de701
--     --from 2026-01-01 --until 2099-12-31 --venues 100000 --buildings 100000
--     --floors 100000 --info-points 100000 --features 3d,info_point,events,crowd_insights,placements --id LIC-DEV-LOCAL
-- ---------------------------------------------------------------------
update public.installation set instance_id = '00000000-0000-4000-8000-0000000de701';
insert into public.licenses (license_id, payload, signature, status, source)
values (
  'LIC-DEV-LOCAL',
  $license${
  "licenseId": "LIC-DEV-LOCAL",
  "client": "Pengembangan Lokal",
  "plan": "dev",
  "validFrom": "2026-01-01T00:00:00Z",
  "validUntil": "2099-12-31T00:00:00Z",
  "quota": {
    "venues": 100000,
    "buildings": 100000,
    "floors": 100000,
    "infoPoints": 100000
  },
  "features": [
    "3d",
    "info_point",
    "events",
    "crowd_insights",
    "placements"
  ],
  "instanceId": "00000000-0000-4000-8000-0000000de701",
  "issuedAt": "2026-12-18T02:20:50Z"
}$license$::jsonb,
  'NPDKxuYCxYVU59TAjeJ+zHCsiKwTP4qH4+Hqv79yG9UljW9AZf9WEz5rdgAliTvxoV61qFO7X7hXNmVxa4VaBg==',
  'active',
  'manual'
);

-- Instalasi dev dianggap sudah menyetujui EULA versi berlaku (T-602), sehingga test yang
-- memasang lisensi tidak perlu melewati persetujuan. Versi harus sama dengan `EULA_VERSION`
-- (packages/domain/src/eula.ts); dijaga `packages/data/test/seed-eula.test.ts`.
insert into public.eula_acceptances (version, license_id, licensee, instance_id)
values ('2026-10-30', 'LIC-DEV-LOCAL', 'Pengembangan Lokal', '00000000-0000-4000-8000-0000000de701');

-- ---------------------------------------------------------------------
-- Pengguna lokal, satu per role, semuanya memakai SEED_ADMIN_PASSWORD:
--   admin@local.test (Super Admin), pengelola@local.test (Admin),
--   editor@local.test, operator@local.test, viewer@local.test
-- ---------------------------------------------------------------------
create function pg_temp.seed_user(
  p_id uuid, p_email text, p_full_name text, p_role public.app_role, p_password text
) returns void
language plpgsql
as $$
begin
  -- Kolom token diisi '' karena GoTrue gagal membaca NULL saat login.
  insert into auth.users (
    instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
    raw_app_meta_data, raw_user_meta_data, created_at, updated_at,
    confirmation_token, recovery_token, email_change_token_new, email_change
  ) values (
    '00000000-0000-0000-0000-000000000000', p_id, 'authenticated', 'authenticated',
    p_email, extensions.crypt(p_password, extensions.gen_salt('bf')), now(),
    '{"provider": "email", "providers": ["email"]}', jsonb_build_object('full_name', p_full_name),
    now(), now(), '', '', '', ''
  );

  insert into auth.identities (
    id, user_id, provider_id, provider, identity_data, last_sign_in_at, created_at, updated_at
  ) values (
    gen_random_uuid(), p_id, p_id::text, 'email',
    jsonb_build_object('sub', p_id::text, 'email', p_email, 'email_verified', true),
    now(), now(), now()
  );

  insert into public.profiles (user_id, full_name, email, role)
  values (p_id, p_full_name, p_email, p_role);
end
$$;

do $$
declare
  v_password text := nullif(current_setting('seed.admin_password', true), '');
begin
  if v_password is null then
    raise warning 'seed.admin_password kosong: pengguna lokal tidak dibuat. Jalankan `pnpm db:reset`.';
    return;
  end if;

  perform pg_temp.seed_user('00000000-0000-4000-8000-000000000001', 'admin@local.test',
    'Super Admin Lokal', 'super_admin', v_password);
  perform pg_temp.seed_user('00000000-0000-4000-8000-000000000002', 'pengelola@local.test',
    'Admin Lokal', 'admin', v_password);
  perform pg_temp.seed_user('00000000-0000-4000-8000-000000000003', 'editor@local.test',
    'Editor Lokal', 'editor', v_password);
  perform pg_temp.seed_user('00000000-0000-4000-8000-000000000004', 'operator@local.test',
    'Operator Lokal', 'operator', v_password);
  perform pg_temp.seed_user('00000000-0000-4000-8000-000000000005', 'viewer@local.test',
    'Viewer Lokal', 'viewer', v_password);
end
$$;

-- ---------------------------------------------------------------------
-- Venue Contoh: satu gedung, dua lantai.
-- Trigger venues_on_created menambah Area Luar, display_settings,
-- tipe lokasi "Lokasi", dan 15 template instruksi.
-- ---------------------------------------------------------------------
-- Info Point contoh terbuka tanpa pairing agar bisa dicoba langsung di pengembangan lokal.
insert into public.venues (
  id, name, address, center, timezone, venue_type, info_point_pairing_required
)
values (
  '10000000-0000-4000-8000-000000000001', 'Venue Contoh', 'Jl. Contoh No. 1, Jakarta',
  'SRID=4326;POINT(106.8272 -6.1754)'::geometry, 'Asia/Jakarta', 'custom', false
);

insert into public.buildings (id, venue_id, name, code, footprint)
values (
  '20000000-0000-4000-8000-000000000001', '10000000-0000-4000-8000-000000000001',
  'Gedung Utama', 'GU',
  'SRID=4326;POLYGON((106.8268 -6.1751, 106.8276 -6.1751, 106.8276 -6.1757, 106.8268 -6.1757, 106.8268 -6.1751))'::geometry
);

insert into public.floors (id, venue_id, building_id, name, level, height_m, sort_order) values
  ('30000000-0000-4000-8000-000000000001', '10000000-0000-4000-8000-000000000001',
   '20000000-0000-4000-8000-000000000001', 'GF', 0, 4.5, 0),
  ('30000000-0000-4000-8000-000000000002', '10000000-0000-4000-8000-000000000001',
   '20000000-0000-4000-8000-000000000001', 'L1', 1, 4, 1);

update public.buildings
set default_floor_id = '30000000-0000-4000-8000-000000000001'
where id = '20000000-0000-4000-8000-000000000001';

update public.venues
set default_building_id = '20000000-0000-4000-8000-000000000001'
where id = '10000000-0000-4000-8000-000000000001';

-- ---------------------------------------------------------------------
-- Jenis fasilitas contoh dengan piktogram bawaan (T-112). Venue sungguhan
-- mendapat jenis bawaan dari template tipe venue (T-302).
-- ---------------------------------------------------------------------
insert into public.facility_types (venue_id, name, icon_path, is_safety, sort_order) values
  ('10000000-0000-4000-8000-000000000001', 'Toilet Pria', 'builtin:toilet-male', false, 0),
  ('10000000-0000-4000-8000-000000000001', 'Toilet Wanita', 'builtin:toilet-female', false, 0),
  ('10000000-0000-4000-8000-000000000001', 'Toilet Difabel', 'builtin:toilet-accessible', false, 0),
  ('10000000-0000-4000-8000-000000000001', 'Musala', 'builtin:prayer-room', false, 0),
  ('10000000-0000-4000-8000-000000000001', 'ATM', 'builtin:atm', false, 0),
  ('10000000-0000-4000-8000-000000000001', 'Informasi', 'builtin:information', false, 0),
  ('10000000-0000-4000-8000-000000000001', 'APAR', 'builtin:fire-extinguisher', true, 1),
  ('10000000-0000-4000-8000-000000000001', 'Titik Kumpul', 'builtin:assembly-point', true, 1);

-- ---------------------------------------------------------------------
-- SMTP lokal ke Mailpit (T-010): email Auth (reset password, undangan) dikirim
-- Edge Function auth-email memakai SMTP Pengaturan Sistem; lihat di http://127.0.0.1:54324.
-- Nama host adalah kontainer Mailpit di jaringan Docker Supabase lokal (project_id indoor-map).
-- ---------------------------------------------------------------------
update public.system_settings
set smtp_host = 'supabase_inbucket_indoor-map',
    smtp_port = 1025,
    smtp_from = 'PanduArah <panduarahid@gmail.com>';

-- ---------------------------------------------------------------------
-- Alamat Edge Function dari dalam database lokal (pemberitahuan akun terkunci lewat pg_net).
-- Kong di jaringan Docker Supabase lokal; instalasi klien diisi installer (T-411).
-- ---------------------------------------------------------------------
insert into app.server_settings (key, value)
values ('functions_url', 'http://supabase_kong_indoor-map:8000/functions/v1');
-- Alamat Admin untuk tautan berhenti berlangganan di email notifikasi (T-598).
insert into app.server_settings (key, value) values ('admin_url', 'http://127.0.0.1:5173');
