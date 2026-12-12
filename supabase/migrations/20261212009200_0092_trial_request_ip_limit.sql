-- T-607 (TC-LOAD-16): batas kiriman form trial per alamat IP dijaga database.
--
-- Edge Function `trial-request` membatasi 5 kiriman per menit per IP di memori worker, tetapi
-- runtime menjalankan beberapa worker sekaligus dan mengganti worker yang kehabisan jatah CPU,
-- sehingga saat diserbu hitungannya terpecah dan terus mulai dari nol: uji beban mencatat 40
-- permintaan (dan 40 email verifikasi) dari satu IP dalam 2 menit. Batas yang sama kini diperiksa
-- saat menyimpan; hasil `null` berarti ditolak dan Edge Function menjawab 429 tanpa email.

create index trial_requests_ip_idx on hosting.trial_requests (ip, created_at);

create or replace function public.hosting_request_create(
  p_request jsonb,
  p_ip text,
  p_token_hash text
) returns uuid
language plpgsql security definer
set search_path = ''
as $$
declare
  v_id uuid;
begin
  -- Kiriman bersamaan dari satu IP diantre agar tidak lolos bersama sebelum terhitung.
  perform pg_advisory_xact_lock(hashtext('trial-request-ip:' || coalesce(p_ip, '')));
  if (
    select count(*) from hosting.trial_requests r
    where r.ip = p_ip and r.created_at > now() - interval '1 minute'
  ) >= 5 then
    return null;
  end if;
  insert into hosting.trial_requests
    (name, institution, title, email, phone, building_type, building_size, language, ip,
     token_hash)
  values (
    p_request->>'name', p_request->>'institution', p_request->>'title',
    lower(p_request->>'email'), p_request->>'phone', p_request->>'buildingType',
    p_request->>'buildingSize', coalesce(p_request->>'language', 'id'), p_ip, p_token_hash)
  returning id into v_id;
  return v_id;
end
$$;
