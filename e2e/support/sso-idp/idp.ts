// IdP uji T-592b (start.sh): Keycloak realm `kampus` membaca direktori OpenLDAP (people.ldif).

export const SSO_DOMAIN = 'kampus.test';

/** Password akun direktori `sari` dan `budi` di people.ldif. */
export const IDP_PASSWORD = 'SandiDirektori-2026';

export const IDP_METADATA_URL =
  'http://idp.panduarah.test:8180/realms/kampus/protocol/saml/descriptor';
