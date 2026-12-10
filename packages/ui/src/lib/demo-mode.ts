/**
 * Banner "Demo" hanya untuk server demo penjualan vendor: `web-entrypoint.sh` mengisi meta
 * `panduarah-demo` dengan "1" bila `PANDUARAH_DEMO=1` (deploy/demo.sh). Dibaca dari HTML saat
 * berjalan, bukan dari `import.meta.env`, karena nilai build hanya penanda yang bisa dilipat
 * minifier sebelum container mengisinya.
 */
export function isDemoMode(doc: Pick<Document, 'querySelector'> = document): boolean {
  return doc.querySelector<HTMLMetaElement>('meta[name="panduarah-demo"]')?.content === '1';
}
