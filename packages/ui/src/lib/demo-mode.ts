/**
 * Banner "Demo" hanya untuk server demo penjualan vendor: `web-entrypoint.sh` mengisi meta
 * `panduarah-demo` (penanda `__PANDUARAH_DEMO__` di index.html) dengan "1" bila `PANDUARAH_DEMO=1`
 * (deploy/demo.sh). Dibaca dari HTML saat berjalan, bukan dari `import.meta.env`, karena build
 * image sama untuk semua server dan perbandingan konstanta bisa dilipat minifier.
 */
export function isDemoMode(doc: Pick<Document, 'querySelector'> = document): boolean {
  return doc.querySelector<HTMLMetaElement>('meta[name="panduarah-demo"]')?.content === '1';
}
