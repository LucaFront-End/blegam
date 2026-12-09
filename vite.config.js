import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { createClient, OAuthStrategy } from '@wix/sdk'
import { items } from '@wix/data'

const wixClient = createClient({
  modules: { items },
  auth: OAuthStrategy({
    clientId: '04379a33-416c-45cb-8d77-71afbf63fa6f',
    siteId: 'e91b7a1a-bc15-47f9-ab29-a8091cf74982'
  })
})

const SUPABASE_URL =
  process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://qjypeuzvyesbbqigtkvx.supabase.co';
const SUPABASE_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
  'sb_publishable_iQznYI8waLuqWmHLFTv87w_Zb2Jo54z';

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

// Custom local middleware plugin to mock Vercel sitemaps in Vite local dev server
const localSitemapsPlugin = () => ({
  name: 'local-sitemaps',
  configureServer(server) {
    server.middlewares.use((req, res, next) => {
      // Normalize url to ignore query params
      const urlPath = (req.url || '').split('?')[0];
      const today = new Date().toISOString().split('T')[0];
      const SITE_URL = 'http://localhost:5173';

      if (urlPath === '/sitemap.xml') {
        const xml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>${SITE_URL}/sitemap-static.xml</loc>
    <lastmod>${today}</lastmod>
  </sitemap>
  <sitemap>
    <loc>${SITE_URL}/sitemap-ciudades.xml</loc>
    <lastmod>${today}</lastmod>
  </sitemap>
  <sitemap>
    <loc>${SITE_URL}/sitemap-salas.xml</loc>
    <lastmod>${today}</lastmod>
  </sitemap>
  <sitemap>
    <loc>${SITE_URL}/sitemap-masod.xml</loc>
    <lastmod>${today}</lastmod>
  </sitemap>
  <sitemap>
    <loc>${SITE_URL}/sitemap-accesos.xml</loc>
    <lastmod>${today}</lastmod>
  </sitemap>
</sitemapindex>`;
        res.setHeader('Content-Type', 'application/xml');
        res.end(xml);
        return;
      }

      if (urlPath === '/sitemap-static.xml') {
        const STATIC_PAGES = [
          { loc: '/',                     priority: '1.0', changefreq: 'weekly' },
          { loc: '/nosotros',             priority: '0.8', changefreq: 'monthly' },
          { loc: '/servicios',            priority: '0.8', changefreq: 'monthly' },
          { loc: '/control-de-accesos',   priority: '0.9', changefreq: 'monthly' },
          { loc: '/salas-de-oralidad',    priority: '0.9', changefreq: 'monthly' },
          { loc: '/masod',                priority: '0.9', changefreq: 'monthly' },
          { loc: '/proyectos',            priority: '0.8', changefreq: 'weekly' },
          { loc: '/contacto',             priority: '0.8', changefreq: 'monthly' },
          { loc: '/aviso-de-privacidad',  priority: '0.5', changefreq: 'monthly' },
          { loc: '/politica-de-calidad',  priority: '0.5', changefreq: 'monthly' },
          { loc: '/zonas',                priority: '0.7', changefreq: 'weekly' },
        ];
        const urls = STATIC_PAGES.map(p => `
  <url>
    <loc>${SITE_URL}${p.loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${p.changefreq}</changefreq>
    <priority>${p.priority}</priority>
  </url>`).join('');

        const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;
        res.setHeader('Content-Type', 'application/xml');
        res.end(xml);
        return;
      }

      const serveWixSitemap = async (collectionId) => {
        try {
          const results = await wixClient.items.query(collectionId).limit(1000).find();
          const urls = (results.items || [])
            .filter(item => item.slug)
            .map(item => `
  <url>
    <loc>${SITE_URL}/ciudades/${escapeXml(item.slug)}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>`)
            .join('');

          const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;
          res.setHeader('Content-Type', 'application/xml');
          res.end(xml);
        } catch (err) {
          console.error('Error serving local sitemaps from Wix:', err);
          res.statusCode = 500;
          res.end('Error loading landings sitemap');
        }
      };

      const serveSupabaseSitemap = async (tableName) => {
        try {
          const headers = {
            apikey: SUPABASE_KEY,
            Accept: 'application/json',
            ...(SUPABASE_KEY.startsWith('eyJ') ? { Authorization: `Bearer ${SUPABASE_KEY}` } : {}),
          };
          const rows = [];
          let offset = 0;
          while (true) {
            const r = await fetch(
              `${SUPABASE_URL.replace(/\/+$/, '')}/rest/v1/${encodeURIComponent(
                tableName
              )}?select=*&limit=1000&offset=${offset}`,
              { headers, cache: 'no-store' }
            );
            if (!r.ok) throw new Error(`Supabase HTTP ${r.status}`);
            const batch = await r.json();
            if (!Array.isArray(batch) || batch.length === 0) break;
            rows.push(...batch);
            if (batch.length < 1000) break;
            offset += 1000;
          }

          const urls = rows
            .map(item => (item.Slug || item.slug || '').trim())
            .filter(Boolean)
            .map(slug => `
  <url>
    <loc>${SITE_URL}/ciudades/${escapeXml(encodeURIComponent(slug))}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>`)
            .join('');

          const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;
          res.setHeader('Content-Type', 'application/xml');
          res.end(xml);
        } catch (err) {
          console.error(`Error serving local Supabase sitemap (${tableName}):`, err);
          res.setHeader('Content-Type', 'application/xml');
          res.end('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"></urlset>');
        }
      };

      if (urlPath === '/sitemap-ciudades.xml' || urlPath === '/sitemap-landings.xml') {
        serveWixSitemap('Landingprincipalciudades');
        return;
      }

      if (urlPath === '/sitemap-salas.xml') {
        serveWixSitemap('LandingdeSalasdeJuiciosOrales');
        return;
      }

      if (urlPath === '/sitemap-masod.xml') {
        serveSupabaseSitemap('LANDING DE MASOD');
        return;
      }

      if (urlPath === '/sitemap-accesos.xml') {
        serveSupabaseSitemap('Landing Control de Accesos');
        return;
      }

      next();
    });
  }
});

// https://vite.dev/config/
export default defineConfig({
  envPrefix: ['VITE_', 'NEXT_PUBLIC_'],
  plugins: [react(), localSitemapsPlugin()],
})
