FROM postgres:17-bookworm

ARG PG_NET_VERSION=v0.19.5
ARG WITH_EXTENSIONS=all

RUN set -eux; \
    apt-get update; \
    if [ "$WITH_EXTENSIONS" = all ]; then \
      apt-get install -y --no-install-recommends postgresql-17-postgis-3 postgresql-17-cron \
        postgresql-server-dev-17 libcurl4-openssl-dev build-essential ca-certificates curl; \
      curl -fsSL "https://github.com/supabase/pg_net/archive/refs/tags/${PG_NET_VERSION}.tar.gz" | tar xz -C /tmp; \
      make -C /tmp/pg_net-* && make -C /tmp/pg_net-* install; \
      rm -rf /tmp/pg_net-*; \
      apt-get purge -y postgresql-server-dev-17 build-essential libcurl4-openssl-dev; \
      apt-get install -y --no-install-recommends libcurl4; \
      apt-get autoremove -y; \
    elif [ "$WITH_EXTENSIONS" = postgis ]; then \
      apt-get install -y --no-install-recommends postgresql-17-postgis-3; \
    fi; \
    rm -rf /var/lib/apt/lists/*
