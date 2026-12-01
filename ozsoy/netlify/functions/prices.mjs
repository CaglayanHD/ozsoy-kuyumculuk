import { json, fetchHarem, loadConfig, priceOf } from './_lib.mjs';

export default async () => {
  try {
    const [{ data, sourceTime }, cfg] = await Promise.all([fetchHarem(), loadConfig()]);
    const products = cfg.products.filter((p) => p.visible).map((p) => {
      const { buy, sell } = priceOf(p, data);
      return { id: p.id, name: p.name, buy, sell };
    });
    return json({ ok: true, fetchedAt: new Date().toISOString(), sourceTime, products });
  } catch (e) {
    console.error('prices error:', e.message);
    return json({ ok: false, error: 'Fiyat bağlantısı geçici olarak çalışmıyor.' }, 503);
  }
};
export const config = { path: '/api/prices' };
