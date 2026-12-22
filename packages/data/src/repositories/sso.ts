import {
  type AppRole,
  AppRoleSchema,
  type SsoProvider,
  ssoEmailDomain,
  type UserId,
  UserIdSchema,
} from '@indoor/domain';
import { toAuthError } from '../auth';
import { DataError, toDataError } from '../errors';
import { fromFunctionError } from '../functions';
import type { Db } from '../supabase';

/** Akun SSO yang didaftarkan Super Admin beserta role-nya. */
export interface SsoAccount {
  userId: UserId;
  providerId: string;
  email: string;
  fullName: string;
  role: AppRole;
  isActive: boolean;
  lastSignInAt: string | null;
}

export interface RegisterSsoAccountInput {
  providerId: string;
  email: string;
  fullName: string;
  role: AppRole;
}

/** Alamat Admin sebagai penyedia layanan (SP) yang dimasukkan pengelola IdP. */
export interface SsoServiceProvider {
  /** EntityID sekaligus alamat metadata SP. */
  metadataUrl: string;
  /** Assertion Consumer Service: tujuan jawaban IdP. */
  acsUrl: string;
}

export interface SsoRepository {
  serviceProvider(): SsoServiceProvider;
  /** Ada penyedia SSO aktif, jadi halaman masuk menawarkan "Masuk dengan SSO". */
  loginAvailable(): Promise<boolean>;
  /**
   * Alamat IdP untuk email ini; sesudah IdP, GoTrue kembali ke `redirectTo` membawa sesi atau
   * galat (`ssoRedirectError`). Galat `not_found` bila domain email belum punya penyedia.
   */
  signInUrl(email: string, redirectTo: string): Promise<string>;
  /** Penyedia SAML (Super Admin). */
  providers(): Promise<SsoProvider[]>;
  /** Akun SSO terdaftar (Super Admin). */
  accounts(): Promise<SsoAccount[]>;
  /** Menambah penyedia dari metadata IdP lewat Edge Function `admin-sso` (Super Admin). */
  addProvider(input: { metadataXml: string; domains: string[] }): Promise<void>;
  /** Menghapus penyedia tanpa akun terdaftar (Super Admin). */
  removeProvider(providerId: string): Promise<void>;
  /** Mendaftarkan email SSO beserta role sebelum orangnya masuk (Super Admin, kuota pengguna). */
  registerAccount(input: RegisterSsoAccountInput): Promise<UserId>;
}

export function createSsoRepository(db: Db, apiUrl: string): SsoRepository {
  const saml = `${apiUrl.replace(/\/+$/, '')}/auth/v1/sso/saml`;
  return {
    serviceProvider: () => ({ metadataUrl: `${saml}/metadata`, acsUrl: `${saml}/acs` }),

    async loginAvailable() {
      const { data, error } = await db.rpc('sso_login_available');
      if (error) throw toDataError(error);
      return data;
    },

    async signInUrl(email, redirectTo) {
      const domain = ssoEmailDomain(email);
      if (!domain) throw new DataError('invalid', { message: 'Masukkan email kantor Anda.' });
      const { data, error } = await db.auth.signInWithSSO({
        domain,
        options: { redirectTo, skipBrowserRedirect: true },
      });
      if (error) {
        if (error.code === 'sso_provider_not_found') {
          throw new DataError('not_found', {
            code: error.code,
            message: `Domain ${domain} belum diatur untuk SSO. Masuk dengan password, atau hubungi Super Admin.`,
            cause: error,
          });
        }
        throw toAuthError(error);
      }
      return data.url;
    },

    async providers() {
      const { data, error } = await db.rpc('sso_providers_list');
      if (error) throw toDataError(error);
      return data.map((row) => ({
        id: row.id,
        entityId: row.entity_id,
        domains: row.domains,
        accounts: row.accounts,
        createdAt: row.created_at,
      }));
    },

    async accounts() {
      const { data, error } = await db.rpc('sso_accounts_list');
      if (error) throw toDataError(error);
      return data.map((row) => ({
        userId: UserIdSchema.parse(row.user_id),
        providerId: row.provider_id,
        email: row.email,
        fullName: row.full_name,
        role: AppRoleSchema.parse(row.role),
        isActive: row.is_active,
        lastSignInAt: row.last_sign_in_at,
      }));
    },

    async addProvider(input) {
      const { error } = await db.functions.invoke('admin-sso', {
        body: { action: 'add_provider', ...input },
      });
      if (error) throw await fromFunctionError(error);
    },

    async removeProvider(providerId) {
      const { error } = await db.functions.invoke('admin-sso', {
        body: { action: 'remove_provider', providerId },
      });
      if (error) throw await fromFunctionError(error);
    },

    async registerAccount(input) {
      const { data, error } = await db.rpc('sso_account_register', {
        p_provider_id: input.providerId,
        p_email: input.email,
        p_full_name: input.fullName,
        p_role: input.role,
      });
      if (error) throw toDataError(error);
      return UserIdSchema.parse(data);
    },
  };
}
