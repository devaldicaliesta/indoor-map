FROM python:3.15-slim
# Pembaruan keamanan paket Debian di atas image dasar (lihat deploy/Dockerfile).
RUN apt-get update -o APT::Update::Error-Mode=any \
  && apt-get upgrade -y --no-install-recommends \
  && rm -rf /var/lib/apt/lists/*
WORKDIR /srv
COPY requirements.txt .
# pip hanya alat pasang; dihapus agar pustaka yang di-vendor-nya tidak ikut ke image layanan.
RUN pip install --no-cache-dir -r requirements.txt && pip uninstall -y pip
COPY app ./app
COPY notices.py /tmp/notices.py
RUN python /tmp/notices.py > /srv/THIRD-PARTY-NOTICES.txt && rm /tmp/notices.py
RUN useradd --system --no-create-home converter
USER converter
# Array gambar besar selalu lewat mmap agar memorinya kembali ke OS setelah setiap konversi;
# tanpa ini glibc menaikkan ambangnya dan memori proses terus tumbuh (uji TC-LOAD-14).
ENV PORT=8090 MALLOC_MMAP_THRESHOLD_=131072
EXPOSE 8090
HEALTHCHECK CMD python -c "import urllib.request; urllib.request.urlopen('http://127.0.0.1:8090/health')"
CMD ["python", "-m", "app.server"]
