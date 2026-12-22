import { currentLicenseId, releaseLicense, restoreLicense, sql } from './license';

const withoutLastAdminGuard = (statement: string) =>
  sql(`alter table public.profiles disable trigger profiles_guard_last_super_admin;
       ${statement}
       alter table public.profiles enable trigger profiles_guard_last_super_admin;`);

/**
 * Meniru instalasi baru: tanpa pengguna aktif, tanpa lisensi, belum pernah menyetujui EULA.
 * Mengembalikan fungsi pemulih yang juga menghapus Super Admin pertama buatan test (`email`).
 */
export function freshInstallation(email: string): () => void {
  const license = currentLicenseId();
  const eula = sql(`select coalesce(json_agg(e), '[]') from public.eula_acceptances e;`);
  const users = withoutLastAdminGuard(
    'update public.profiles set is_active = false where is_active returning user_id;',
  )
    .split('\n')
    .filter((line) => /^[0-9a-f-]{36}$/.test(line));
  releaseLicense();
  sql('delete from public.eula_acceptances;');
  return () => {
    // Lisensi dulu: batas pengguna lisensi trial menolak akun lama diaktifkan lagi.
    restoreLicense(license);
    sql(`update public.profiles set is_active = true
         where user_id in (${users.map((id) => `'${id}'`).join(',')});
         delete from public.eula_acceptances;
         insert into public.eula_acceptances overriding system value
         select * from json_populate_recordset(null::public.eula_acceptances,
           '${eula.replaceAll("'", "''")}'::json);`);
    withoutLastAdminGuard(`delete from auth.users where email = '${email}';`);
  };
}
