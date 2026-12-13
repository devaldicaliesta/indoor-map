-- Daftar instalasi Vendor Portal menyebut paket dan masa berlaku dari lisensi terakhir. Setelah
-- lisensi itu dicabut, kolom tersebut tetap terisi, sehingga instalasi tampak masih berlisensi.
-- license_revoked memberi tahu dasbor bahwa lisensi terakhirnya dicabut.
drop function public.vendor_installations();

create function public.vendor_installations()
returns table (
  id uuid,
  client_id uuid,
  client_name text,
  instance_id uuid,
  name text,
  plan text,
  valid_from timestamptz,
  valid_until timestamptz,
  license_revoked boolean,
  last_version text,
  last_checkin_at timestamptz,
  created_at timestamptz
)
language plpgsql stable security definer
set search_path = ''
as $$
begin
  perform app.require_vendor();
  return query
  select i.id, i.client_id, c.institution, i.instance_id, i.name, i.plan,
    i.valid_from, i.valid_until,
    -- Lisensi baru selalu menggantikan yang berlaku, tidak yang dicabut; jadi tanpa lisensi
    -- berlaku dan dengan satu yang dicabut berarti lisensi terakhirnya dicabut.
    not exists (
      select 1 from vendor.licenses l where l.installation_id = i.id and l.status = 'active'
    ) and exists (
      select 1 from vendor.licenses l where l.installation_id = i.id and l.status = 'revoked'
    ),
    i.last_version, i.last_checkin_at, i.created_at
  from vendor.installations i
  join vendor.clients c on c.id = i.client_id
  order by c.institution, i.created_at;
end
$$;

revoke execute on function public.vendor_installations() from public, anon;
grant execute on function public.vendor_installations() to authenticated;
