# Image rilis, dibangun vendor lewat deploy/build-release.sh (bukan di server klien). Target
# `web`: Caddy (HTTPS + gateway) dengan build statis Admin dan Visitor. Target `functions`: Edge
# Runtime berisi Edge Function dan paket domain yang diimpornya. Target `cad`: cad-converter.
FROM node:26-slim AS build
WORKDIR /repo
COPY . .
# CA proxy perusahaan (deploy/ca/*.crt, opsional) agar unduhan dependensi lolos pemeriksaan TLS.
RUN cat deploy/ca/*.crt > /build-ca.pem 2>/dev/null || : > /build-ca.pem
ENV NODE_EXTRA_CA_CERTS=/build-ca.pem
# Node 25+ tidak lagi membawa corepack; dipasang dari npm agar pnpm mengikuti `packageManager`.
RUN npm install -g corepack && corepack enable
# Skrip install tidak dibutuhkan untuk build (satu-satunya, CLI supabase, tidak dipakai di sini).
RUN pnpm install --frozen-lockfile --ignore-scripts
# Alamat API dan kunci anon baru diketahui di server klien (install.sh membangkitkannya), jadi
# build memakai penanda yang diganti web-entrypoint.sh saat container mulai. Penanda Demo
# (__PANDUARAH_DEMO__) sudah tertulis di index.html Admin dan Visitor.
ENV VITE_SUPABASE_URL=__PANDUARAH_API_URL__ \
    VITE_SUPABASE_ANON_KEY=__PANDUARAH_ANON_KEY__ \
    VITE_CAD_CONVERTER_URL=__PANDUARAH_API_URL__/cad
RUN pnpm --filter @indoor/admin --filter @indoor/visitor build \
  && grep -rlq __PANDUARAH_API_URL__ apps/admin/dist \
  && grep -rlq __PANDUARAH_ANON_KEY__ apps/visitor/dist \
  && grep -lq __PANDUARAH_DEMO__ apps/admin/dist/index.html apps/visitor/dist/index.html
# Paket domain mandiri (dengan node_modules nyata) untuk import relatif Edge Function, beserta
# pemberitahuan lisensi paket yang ikut di dalamnya.
RUN pnpm --filter @indoor/domain deploy --legacy --prod /out/domain \
  && node --experimental-strip-types tools/third-party-notices/src/cli.ts \
    'PanduArah Edge Function (paket domain)' /out/domain/node_modules > /out/domain/THIRD-PARTY-NOTICES.txt

# Biner Caddy resmi 2.11.9 membawa golang.org/x/net 0.60.0 (CVE-2026-78661 diperbaiki di 0.62.0,
# CVE-2026-97044 di 0.64.0) dan klauspost/compress 1.20.1 (CVE-2026-116591, diperbaiki di 1.20.2), dan belum ada rilis Caddy
# yang lebih baru. Versi Caddy yang sama dibangun ulang dengan dependensi yang sudah diperbaiki.
# Kembali ke biner resmi begitu Caddy merilis versi dengan keduanya.
FROM caddy:2.11.9-builder-alpine AS caddy
COPY deploy/ca /tmp/ca
RUN cat /etc/ssl/certs/ca-certificates.crt /tmp/ca/*.crt > /tmp/build-ca.pem 2>/dev/null || true
RUN SSL_CERT_FILE=/tmp/build-ca.pem xcaddy build v2.11.9 \
    --replace golang.org/x/net=golang.org/x/net@v0.64.0 \
    --replace github.com/klauspost/compress=github.com/klauspost/compress@v1.20.5 --output /out/caddy \
  && /out/caddy version

FROM caddy:2.11.9-alpine AS web
# Pembaruan keamanan paket Alpine di atas image dasar; dipindai Trivy di CI (T-603).
RUN apk upgrade --no-cache
COPY --from=caddy /out/caddy /usr/bin/caddy
COPY --from=build /repo/apps/admin/dist /opt/panduarah/www/admin
COPY --from=build /repo/apps/visitor/dist /opt/panduarah/www/visitor
COPY deploy/Caddyfile /etc/caddy/Caddyfile
COPY deploy/web-entrypoint.sh /usr/local/bin/web-entrypoint.sh
ENTRYPOINT ["/usr/local/bin/web-entrypoint.sh"]
CMD ["caddy", "run", "--config", "/etc/caddy/Caddyfile", "--adapter", "caddyfile"]

FROM supabase/edge-runtime:v1.79.1 AS functions
# Pembaruan keamanan paket Debian di atas image dasar (T-603). Error-Mode=any: build gagal bila
# repositori tidak terjangkau, alih-alih diam-diam memakai indeks lama tanpa pembaruan.
RUN apt-get update -o APT::Update::Error-Mode=any \
  && apt-get upgrade -y --no-install-recommends \
  && rm -rf /var/lib/apt/lists/*
COPY --from=build /out/domain /srv/packages/domain
COPY supabase/functions /srv/supabase/functions
COPY deploy/functions/main /srv/main
CMD ["start", "--main-service", "/srv/main"]

# Sama dengan services/cad-converter/Dockerfile, ditambah CA proxy dari deploy/ca untuk pip.
FROM python:3.15-slim AS cad
# Pembaruan keamanan paket Debian di atas image dasar, sama dengan image `functions`.
RUN apt-get update -o APT::Update::Error-Mode=any \
  && apt-get upgrade -y --no-install-recommends \
  && rm -rf /var/lib/apt/lists/*
WORKDIR /srv
COPY deploy/ca /tmp/ca
RUN cat /etc/ssl/certs/ca-certificates.crt /tmp/ca/*.crt > /tmp/build-ca.pem 2>/dev/null || true
COPY services/cad-converter/requirements.txt .
# pip hanya alat pasang; dihapus agar pustaka yang di-vendor-nya tidak ikut ke image layanan.
RUN PIP_CERT=/tmp/build-ca.pem pip install --no-cache-dir -r requirements.txt \
  && pip uninstall -y pip && rm -rf /tmp/ca /tmp/build-ca.pem
COPY services/cad-converter/app ./app
COPY services/cad-converter/notices.py /tmp/notices.py
RUN python /tmp/notices.py > /srv/THIRD-PARTY-NOTICES.txt && rm /tmp/notices.py
RUN useradd --system --no-create-home converter
USER converter
# Array gambar besar selalu lewat mmap agar memorinya kembali ke OS setelah setiap konversi;
# tanpa ini glibc menaikkan ambangnya dan memori proses terus tumbuh (uji TC-LOAD-14).
ENV PORT=8090 MALLOC_MMAP_THRESHOLD_=131072
EXPOSE 8090
HEALTHCHECK CMD python -c "import urllib.request; urllib.request.urlopen('http://127.0.0.1:8090/health')"
CMD ["python", "-m", "app.server"]
