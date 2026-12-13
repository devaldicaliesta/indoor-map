#!/usr/bin/env bash
# IdP SAML uji untuk E2E SSO (T-592b): Keycloak membaca akun dari OpenLDAP, seperti klien yang
# menghubungkan AD/LDAP lewat IdP. Hanya untuk test, tidak ikut paket instalasi. Browser membuka
# IdP di idp.panduarah.test:8180; GoTrue tidak perlu menghubunginya karena metadata IdP ditempel.
set -euo pipefail
here=$(cd "$(dirname "$0")" && pwd)
network=${SSO_IDP_NETWORK:-supabase_network_indoor-map}

"$here/enable-saml.sh"

docker rm -f panduarah-sso-ldap panduarah-sso-keycloak >/dev/null 2>&1 || true
docker run -d --name panduarah-sso-ldap --network "$network" --network-alias openldap.panduarah.test \
  -e LDAP_ORGANISATION=Kampus -e LDAP_DOMAIN=kampus.test -e LDAP_ADMIN_PASSWORD=admin-ldap-uji \
  -v "$here/people.ldif:/container/service/slapd/assets/config/bootstrap/ldif/custom/people.ldif:ro" \
  osixia/openldap:1.5.0 --copy-service >/dev/null
docker run -d --name panduarah-sso-keycloak --network "$network" -p 8180:8180 \
  -e KC_BOOTSTRAP_ADMIN_USERNAME=admin -e KC_BOOTSTRAP_ADMIN_PASSWORD=admin-keycloak-uji \
  -e KC_HTTP_PORT=8180 -e KC_HOSTNAME=http://idp.panduarah.test:8180 \
  -v "$here/kampus-realm.json:/opt/keycloak/data/import/kampus-realm.json:ro" \
  quay.io/keycloak/keycloak:26.0.7 start-dev --import-realm >/dev/null

if ! grep -q "idp.panduarah.test" /etc/hosts; then
  echo "127.0.0.1 idp.panduarah.test" | ${SUDO-sudo} tee -a /etc/hosts >/dev/null
fi

for _ in $(seq 1 180); do
  if curl -sf --noproxy '*' -o /dev/null \
    http://idp.panduarah.test:8180/realms/kampus/protocol/saml/descriptor; then
    echo "IdP uji siap: http://idp.panduarah.test:8180/realms/kampus"
    exit 0
  fi
  sleep 1
done
echo "IdP uji tidak siap dalam 3 menit" >&2
docker logs panduarah-sso-keycloak 2>&1 | tail -30 >&2
exit 1
