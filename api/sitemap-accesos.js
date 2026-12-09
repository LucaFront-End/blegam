/* global process */
// api/sitemap-accesos.js
// Vercel Serverless Function — Dynamic Control de Accesos Landings Sitemap (Supabase: "Landing Control de Accesos")

const SITE_URL = 'https://www.blegam.com';
const SUPABASE_URL =
  process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://qjypeuzvyesbbqigtkvx.supabase.co';
const SUPABASE_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
  'sb_publishable_iQznYI8waLuqWmHLFTv87w_Zb2Jo54z';
const TABLE_NAME = 'Landing Control de Accesos';

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

async function fetchAllRows() {
  const headers = {
    apikey: SUPABASE_KEY,
    Accept: 'application/json',
    ...(SUPABASE_KEY.startsWith('eyJ') ? { Authorization: `Bearer ${SUPABASE_KEY}` } : {}),
  };
  const pageSize = 1000;
  let offset = 0;
  const rows = [];

  while (true) {
    const endpoint = `${SUPABASE_URL.replace(/\/+$/, '')}/rest/v1/${encodeURIComponent(
      TABLE_NAME
    )}?select=*&limit=${pageSize}&offset=${offset}`;
    const response = await fetch(endpoint, { headers, cache: 'no-store' });
    if (!response.ok) {
      throw new Error(`Supabase HTTP ${response.status}`);
    }
    const batch = await response.json();
    if (!Array.isArray(batch) || batch.length === 0) break;
    rows.push(...batch);
    if (batch.length < pageSize) break;
    offset += pageSize;
  }

  return rows;
}

export default async function handler(req, res) {
  try {
    const items = await fetchAllRows();
    const today = new Date().toISOString().split('T')[0];

    const urls = items
      .map((item) => (item.Slug || item.slug || '').trim())
      .filter(Boolean)
      .map((slug) => {
        const loc = escapeXml(`${SITE_URL}/ciudades/${encodeURIComponent(slug)}`);
        return `
  <url>
    <loc>${loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>`;
      })
      .join('');

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;

    res.setHeader('Content-Type', 'application/xml');
    res.setHeader('Cache-Control', 's-maxage=60, stale-while-revalidate=300');
    res.status(200).send(xml);
  } catch (err) {
    console.error('Error generating accesos landings sitemap:', err);
    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
</urlset>`;
    res.setHeader('Content-Type', 'application/xml');
    res.status(200).send(xml);
  }
}
