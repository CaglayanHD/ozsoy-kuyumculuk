import { json, verifyRequest, loadConfig, saveConfig, validateProducts, fetchHarem } from './_lib.mjs';

export default async (req) => {
  if (!verifyRequest(req)) return json({ error: 'Oturum geçersiz. Lütfen tekrar giriş yapın.' }, 401);
  try {
    if (req.method === 'GET') {
      const cfg = await loadConfig();
      let raw = null, rawError = null;
      try { raw = (await fetchHarem({ force: true })).data; } catch (e) { rawError = e.message; }
      return json({ config: cfg, raw, rawError });
    }
    if (req.method === 'PUT') {
      let body = {};
      try { body = await req.json(); } catch {}
      const v = validateProducts(body.products);
      if (v.error) return json({ error: v.error }, 400);
      return json({ config: await saveConfig(v.products) });
    }
    return json({ error: 'Yöntem desteklenmiyor.' }, 405);
  } catch (e) {
    console.error('admin-config error:', e.message);
    return json({ error: 'Sunucu hatası.' }, 500);
  }
};
export const config = { path: '/api/admin/config' };
