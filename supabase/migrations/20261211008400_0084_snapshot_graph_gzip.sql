-- T-607: publish juga menulis salinan gzip graf terbit (`v{n}.graph.json.gz`) di bucket publik,
-- agar gateway on-premise tidak mengompresi graf ±6 MB untuk setiap pengunjung baru.
update storage.buckets
set allowed_mime_types = array['application/json', 'application/gzip']
where id = 'snapshots';
