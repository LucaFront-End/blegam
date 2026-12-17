// scripts/prerender-seo.mjs
// Post-build static HTML SEO prerenderer for Blegam Corp (pure Node ESM)

import fs from 'node:fs';
import path from 'node:path';
import { createClient, OAuthStrategy } from '@wix/sdk';
import { items } from '@wix/data';

const SITE_URL = 'https://www.blegam.com';
const DIST_DIR = path.join(process.cwd(), 'dist');
const LOCAL_LANDINGS_JSON = path.join(process.cwd(), 'src', 'data', 'landings.json');

const SUPABASE_URL =
  process.env.NEXT_PUBLIC_SUPABASE_URL ||
  process.env.VITE_SUPABASE_URL ||
  'https://qjypeuzvyesbbqigtkvx.supabase.co';

const SUPABASE_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
  process.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  'sb_publishable_iQznYI8waLuqWmHLFTv87w_Zb2Jo54z';

const SUPABASE_TABLES = {
  masod: 'LANDING DE MASOD',
  accesos: 'Landing Control de Accesos',
};

const DEFAULT_WHATSAPP_PHONE = '525517390097';

const wixClient = createClient({
  modules: { items },
  auth: OAuthStrategy({
    clientId: '04379a33-416c-45cb-8d77-71afbf63fa6f',
    siteId: 'e91b7a1a-bc15-47f9-ab29-a8091cf74982',
  }),
});

const STATIC_ROUTES = [
  {
    routePath: '/',
    canonicalPath: '/',
    title: 'Instalación de Salas de Juicios Orales e Implementación de IT a Empresas | Blegam Corp',
    description:
      'Blegam Corp es especialista en instalación de Salas de Juicios Orales e implementación de IT a empresas. Integramos audio, video, redes, videoconferencia e infraestructura tecnológica para instituciones y corporativos.',
    h1: 'Infraestructura Crítica para el Futuro Digital',
    lead:
      'Tecnología aplicada a entornos de misión crítica. Instalación de Salas de Juicios Orales, software MASOD® 3.0, control de accesos e implementación de IT para empresas e instituciones en México.',
  },
  {
    routePath: '/nosotros',
    canonicalPath: '/nosotros',
    title: 'Blegam Corp | Expertos en Salas de Juicios Orales y Soluciones IT Empresariales',
    description:
      'Conoce a Blegam Corp, empresa especializada en instalación de Salas de Juicios Orales, integración tecnológica e implementación de IT para empresas, gobierno e instituciones en México.',
    h1: 'Construimos la Infraestructura del Futuro',
    lead:
      'Desde 2010, Blegam Corp es la empresa integradora 100% mexicana que transforma la justicia, la seguridad y las comunicaciones con más de 200 salas implementadas.',
  },
  {
    routePath: '/servicios',
    canonicalPath: '/servicios',
    title: 'Servicios de Implementación de IT e Integración Tecnológica | Blegam Corp',
    description:
      'Descubre los servicios de Blegam Corp: instalación de Salas de Juicios Orales, infraestructura tecnológica, videoconferencia, redes, audio profesional y soluciones IT para empresas.',
    h1: 'Servicios de Misión Crítica',
    lead:
      'Diseño, implementación y soporte de infraestructura tecnológica para justicia digital, seguridad integral, ingeniería de software y broadcast en México.',
  },
  {
    routePath: '/control-de-accesos',
    canonicalPath: '/control-de-accesos',
    title: 'Sistemas de Control de Acceso para Empresas e Instituciones | BLEGAM Corp',
    description:
      'Sistemas integrales de control de acceso: torniquetes, riel, tarjetas RFID y biométricos de huella y rostro. Soluciones para edificios, oficinas, bancos, gobierno y escuelas.',
    h1: 'Sistemas de Control de Acceso para Empresas e Instituciones',
    lead:
      'Sistemas integrales de control de acceso mediante torniquetes, sistemas de riel, tarjetas RFID y lectores biométricos de huella y reconocimiento facial para corporativos e instituciones.',
  },
  {
    routePath: '/salas-de-oralidad',
    canonicalPath: '/salas-de-oralidad',
    title: 'Instalación de Salas de Juicios Orales con Tecnología Especializada | Blegam Corp',
    description:
      'Diseñamos e implementamos Salas de Juicios Orales con sistemas de audio, videograbación, videoconferencia, monitoreo y tecnología especializada para instituciones gubernamentales y judiciales.',
    h1: 'Instalación de Salas de Juicios Orales',
    lead:
      'Soluciones integrales llave en mano para la modernización de salas de audiencia oral digital: audio DSP, cámaras PTZ 4K, redes seguras, almacenamiento NAS y software MASOD®.',
  },
  {
    routePath: '/masod',
    canonicalPath: '/masod',
    title: 'MASOD® 3.0 | Software para Salas de Juicios Orales | Blegam Corp',
    description:
      'MASOD® 3.0 es la plataforma 100% web desarrollada por Blegam Corp para gestión, grabación multicámara, indexación y resguardo de Salas de Juicios Orales en México.',
    h1: 'MASOD® 3.0: El sistema operativo del juicio oral en México',
    lead:
      'Plataforma multimateria 100% web que graba, sincroniza y resguarda cada audiencia judicial en tiempo real con firma criptográfica, doble evidencia y operación multiplataforma.',
  },
  {
    routePath: '/proyectos',
    canonicalPath: '/proyectos',
    title: 'Proyectos de IT y Salas de Juicios Orales Implementados | Blegam Corp',
    description:
      'Conoce los proyectos desarrollados por Blegam Corp en integración tecnológica, implementación de IT empresarial e instalación de Salas de Juicios Orales para diversos sectores.',
    h1: 'Proyectos Exitosos de Infraestructura e Integración Tecnológica',
    lead:
      'Más de 200 proyectos completados en poderes judiciales, dependencias gubernamentales, universidades y empresas privadas en la República Mexicana.',
  },
  {
    routePath: '/contacto',
    canonicalPath: '/contacto',
    title: 'Contacto Blegam Corp | Cotiza tu Proyecto de IT',
    description:
      'Solicita una cotización con Blegam Corp para instalación de Salas de Juicios Orales, infraestructura tecnológica e implementación de IT para empresas.',
    h1: 'Háblanos de tu Proyecto Tecnológico',
    lead:
      'Solicita levantamiento técnico sin costo y cotización ejecutiva con el equipo de ingenieros y consultores de Blegam Corp en todo México.',
  },
  {
    routePath: '/aviso-de-privacidad',
    canonicalPath: '/aviso-de-privacidad',
    title: 'Aviso de Privacidad Integral | Blegam Corp',
    description:
      'Consulta el Aviso de Privacidad Integral de Blegam Corp. Conoce cómo recopilamos, utilizamos, protegemos y tratamos tus datos personales de acuerdo con la LFPDPPP.',
    h1: 'Aviso de Privacidad Integral',
    lead:
      'Políticas de tratamiento, protección y resguardo de datos personales de Blegam Corp conforme a la Ley Federal de Protección de Datos Personales en Posesión de los Particulares (LFPDPPP).',
  },
  {
    routePath: '/politica-de-calidad',
    canonicalPath: '/politica-de-calidad',
    title: 'Política de Calidad | Blegam Corp',
    description:
      'Conoce la Política de Calidad de Blegam Corp y nuestro compromiso con la mejora continua y la excelencia en soluciones tecnológicas.',
    h1: 'Política de Calidad',
    lead:
      'Compromiso institucional de Blegam Corp con la excelencia técnica, la satisfacción del cliente y la mejora continua en proyectos tecnológicos de misión crítica.',
  },
  {
    routePath: '/zonas',
    canonicalPath: '/zonas',
    title: 'Zonas de Servicio | Blegam Corp',
    description:
      'Instalación de Salas de Juicios Orales en todo México. Encuentra tu delegación, municipio o estado y cotiza soluciones tecnológicas de oralidad mercantil y penal.',
    h1: 'Zonas de Servicio y Cobertura Nacional',
    lead:
      'Implementamos infraestructura tecnológica, control de accesos, software MASOD® 3.0 y Salas de Juicios Orales en las principales ciudades, municipios y estados de México.',
  },
];

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeAttr(str) {
  return escapeHtml(str).replace(/"/g, '&quot;');
}

function safeJson(value) {
  return JSON.stringify(value)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026');
}

function buildCanonicalUrl(routePath = '/') {
  if (!routePath || routePath === '/') return `${SITE_URL}/`;
  const clean = routePath.startsWith('/') ? routePath : `/${routePath}`;
  return `${SITE_URL}${clean.replace(/\/+$/, '')}`;
}

function getField(obj, ...keys) {
  if (!obj) return '';
  for (const k of keys) {
    if (obj[k] !== undefined && obj[k] !== null && String(obj[k]).trim() !== '') {
      return String(obj[k]).trim();
    }
  }
  const entries = Object.entries(obj);
  for (const k of keys) {
    const targetKey = k.toLowerCase().replace(/[^a-z0-9]/g, '');
    const match = entries.find(
      ([key]) => key.toLowerCase().replace(/[^a-z0-9]/g, '') === targetKey
    );
    if (match && match[1] !== undefined && match[1] !== null && String(match[1]).trim() !== '') {
      return String(match[1]).trim();
    }
  }
  return '';
}

function normalizeForCompare(str) {
  return (str || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

function stripTrailingZona(text, zona, estado) {
  const cleanText = (text || '').trim();
  const cleanZona = (zona || '').trim();
  const cleanEstado = (estado || '').trim();
  if (!cleanText || !cleanZona) return cleanText;

  const candidates = [];
  if (cleanEstado && normalizeForCompare(cleanEstado) !== normalizeForCompare(cleanZona)) {
    candidates.push(`${cleanZona}, ${cleanEstado}`);
  }
  candidates.push(cleanZona);

  for (const suffixTarget of candidates) {
    const normText = normalizeForCompare(cleanText);
    const normSuffix = ` en ${normalizeForCompare(suffixTarget)}`;
    if (normText.endsWith(normSuffix)) {
      const escapedSuffix = suffixTarget.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const regex = new RegExp(`\\s+en\\s+${escapedSuffix}\\s*$`, 'i');
      const stripped = cleanText.replace(regex, '').trim();
      if (stripped.length < cleanText.length) return stripped;
      const idx = normText.lastIndexOf(normSuffix);
      return cleanText.slice(0, idx).trim();
    }
  }

  const enSplit = cleanText.split(/\s+en\s+/i);
  if (enSplit.length > 1) {
    const tail = normalizeForCompare(enSplit[enSplit.length - 1]);
    if (candidates.some((c) => normalizeForCompare(c) === tail)) {
      return enSplit.slice(0, -1).join(' en ').trim();
    }
  }

  return cleanText;
}

function getDefaultFrase(type) {
  if (type === 'masod') return 'Software para salas de juicios orales';
  if (type === 'accesos') return 'Control de Accesos para Empresas';
  if (type === 'salas') return 'Instalación de Salas de Juicios Orales';
  return 'Infraestructura Tecnológica';
}

function buildSwWhatsappUrl(rawWhatsapp, fullPhrase) {
  if (
    rawWhatsapp &&
    /^https?:\/\//i.test(rawWhatsapp) &&
    (rawWhatsapp.includes('SW-') || rawWhatsapp.toLowerCase().includes('sw-'))
  ) {
    return rawWhatsapp;
  }

  const digitsMatch = (rawWhatsapp || '').match(/\b(521?\d{10}|\d{10,13})\b/);
  const phone = digitsMatch ? digitsMatch[1] : DEFAULT_WHATSAPP_PHONE;
  const text = `SW- Hola quisiera más información de sus servicios de "${fullPhrase}"`;
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
}

function mapLandingItem(item, type) {
  const slug = getField(item, 'Slug', 'slug');
  const ciudad = getField(item, 'Ciudad o Zona', 'Ciudad', 'ciudad', 'Zona', 'zona');
  const estado = getField(item, 'Estado', 'estado');
  const rawTitulo = getField(item, 'Titulo', 'Frase', 'frase', 'Title', 'title');
  const titulo = getField(
    item,
    'Titulo de página',
    'Titulo de pagina',
    'Título de página',
    'tituloDePgina',
    'tituloDePagina',
    'tituloDePagina1',
    'Titulo',
    'titulo',
    'title'
  );
  const excerpt = getField(
    item,
    'Excerpt',
    'Excerpt de página',
    'Excerpt d epágina',
    'excerptDEpgina',
    'excerptDePagina',
    'excerptDepagina',
    'excerpt',
    'descripcion'
  );
  const palabra = getField(
    item,
    'Frase de búsqueda',
    'Frase de busqueda',
    'Palabra',
    'palabra',
    'Frase clave',
    'Keyword',
    'keyword'
  );
  const parrafoSeo = getField(
    item,
    'Párrafo SEO amplio',
    'Parrafo SEO amplio',
    'parrafoSeo',
    'parrafo_seo'
  );
  const zonaClean = (ciudad || estado || 'México').trim();
  const baseFrase = palabra || rawTitulo || titulo || getDefaultFrase(type);
  const fraseClean = stripTrailingZona(baseFrase, zonaClean, estado) || getDefaultFrase(type);
  const fullPhrase = `${fraseClean} en ${zonaClean}`;
  const whatsappPhrase = rawTitulo || fullPhrase;

  const seoTitle =
    getField(
      item,
      'Titulo de SEO',
      'Título de SEO',
      'tituloDeSeo',
      'seoTitle',
      'tituloDeSeo1',
      'Meta Title'
    ) || `${titulo || fullPhrase} | BLEGAM Corp`;

  const seoDescription =
    getField(
      item,
      'Metadescripción',
      'Meta descripción',
      'Metadescripcion',
      'metadescripcin',
      'metadescripcion',
      'metaDescripcion',
      'seoDescription',
      'description'
    ) ||
    excerpt ||
    `Soluciones integrales de ${fullPhrase} con BLEGAM Corp. Ingeniería, implementación, capacitación y soporte especializado en México.`;

  const rawWhatsapp = getField(
    item,
    'whatsapp url',
    'whatsappUrl',
    'whatsapp_url',
    'whatsapp',
    'linkWhatsapp',
    'urlWhatsapp',
    'Whatsapp'
  );

  return {
    type,
    frase: rawTitulo || fullPhrase,
    fraseClean,
    zonaClean,
    fullPhrase,
    slug,
    titulo: titulo || fullPhrase,
    excerpt,
    parrafoSeo,
    seoTitle,
    seoDescription,
    whatsappUrl: buildSwWhatsappUrl(rawWhatsapp, whatsappPhrase),
    ciudad: zonaClean,
    estado: estado || zonaClean,
    palabra: palabra || fraseClean,
    id: item.id || item._id || slug,
  };
}

async function fetchAllSupabaseRows(tableName) {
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
      tableName
    )}?select=*&limit=${pageSize}&offset=${offset}`;
    const res = await fetch(endpoint, { headers });
    if (!res.ok) {
      throw new Error(`Supabase HTTP ${res.status} querying "${tableName}"`);
    }
    const batch = await res.json();
    if (!Array.isArray(batch) || batch.length === 0) break;
    rows.push(...batch);
    if (batch.length < pageSize) break;
    offset += pageSize;
  }

  return rows;
}

async function fetchAllWixItems(collectionId) {
  const all = [];
  let page = await wixClient.items.query(collectionId).limit(1000).find();
  all.push(...(page.items || []));
  while (typeof page.hasNext === 'function' && page.hasNext()) {
    page = await page.next();
    all.push(...(page.items || []));
  }
  return all;
}

function loadLocalFallbackLandings() {
  if (!fs.existsSync(LOCAL_LANDINGS_JSON)) return [];
  try {
    const raw = JSON.parse(fs.readFileSync(LOCAL_LANDINGS_JSON, 'utf8'));
    return Array.isArray(raw) ? raw : [];
  } catch (err) {
    console.warn('[prerender-seo] Could not parse local landings.json fallback:', err.message);
    return [];
  }
}

async function collectAllDynamicLandings() {
  const [sbMasod, sbAccesos, wixHome, wixSalas, wixAccesos] = await Promise.allSettled([
    fetchAllSupabaseRows(SUPABASE_TABLES.masod),
    fetchAllSupabaseRows(SUPABASE_TABLES.accesos),
    fetchAllWixItems('Landingprincipalciudades'),
    fetchAllWixItems('LandingdeSalasdeJuiciosOrales'),
    fetchAllWixItems('LandingControldeAcceso'),
  ]);

  const counts = {
    sbMasod: sbMasod.status === 'fulfilled' ? sbMasod.value.length : 0,
    sbAccesos: sbAccesos.status === 'fulfilled' ? sbAccesos.value.length : 0,
    wixHome: wixHome.status === 'fulfilled' ? wixHome.value.length : 0,
    wixSalas: wixSalas.status === 'fulfilled' ? wixSalas.value.length : 0,
    wixAccesos: wixAccesos.status === 'fulfilled' ? wixAccesos.value.length : 0,
  };

  for (const [label, res] of [
    ['Supabase MASOD', sbMasod],
    ['Supabase Accesos', sbAccesos],
    ['Wix Home', wixHome],
    ['Wix Salas', wixSalas],
    ['Wix Accesos', wixAccesos],
  ]) {
    if (res.status === 'rejected') {
      console.warn(`[prerender-seo] Warning fetching ${label}:`, res.reason?.message || res.reason);
    }
  }

  const localFallback = loadLocalFallbackLandings();

  const mapped = [
    ...(sbMasod.status === 'fulfilled' ? sbMasod.value.map((i) => mapLandingItem(i, 'masod')) : []),
    ...(sbAccesos.status === 'fulfilled'
      ? sbAccesos.value.map((i) => mapLandingItem(i, 'accesos'))
      : []),
    ...(wixHome.status === 'fulfilled' ? wixHome.value.map((i) => mapLandingItem(i, 'home')) : []),
    ...(wixSalas.status === 'fulfilled'
      ? wixSalas.value.map((i) => mapLandingItem(i, 'salas'))
      : []),
    ...(wixAccesos.status === 'fulfilled'
      ? wixAccesos.value.map((i) => mapLandingItem(i, 'accesos'))
      : []),
    ...localFallback.map((i) => mapLandingItem(i, i.type || 'home')),
  ];

  const bySlug = new Map();
  for (const item of mapped) {
    if (!item.slug) continue;
    if (/[<>:"/\\|?*]/.test(item.slug)) continue;
    if (!bySlug.has(item.slug)) {
      bySlug.set(item.slug, item);
    }
  }

  console.log('[prerender-seo] Live CMS & fallback landing sources:', {
    ...counts,
    localFallbackRows: localFallback.length,
    uniqueLandings: bySlug.size,
  });

  return Array.from(bySlug.values());
}

function stripExistingSeoTags(templateHtml) {
  return templateHtml
    .replace(/<title\b[^>]*>[\s\S]*?<\/title>\s*/gi, '')
    .replace(/<meta\b[^>]*\bname=["'](?:description|twitter:[^"']+)["'][^>]*\/?>\s*/gi, '')
    .replace(/<meta\b[^>]*\bproperty=["']og:[^"']+["'][^>]*\/?>\s*/gi, '')
    .replace(/<link\b[^>]*\brel=["']canonical["'][^>]*\/?>\s*/gi, '')
    .replace(/<script\b[^>]*\bid=["']blegam-(?:jsonld|prerender-landing)["'][^>]*>[\s\S]*?<\/script>\s*/gi, '');
}

function buildJsonLd({ canonicalUrl, title, description, isHome, landing }) {
  const org = {
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: 'Blegam Corp',
    alternateName: 'BLEGAM',
    url: `${SITE_URL}/`,
    logo: 'https://static.wixstatic.com/media/45119e_2272013f9e404654886839a31f616e81~mv2.png/v1/crop/x_336,y_380,w_3269,h_1035/fill/w_293,h_93,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/da2d14_6aea49ab4c4147119b2127f409173c57~mv2.png',
    email: 'info@blegam.com.mx',
    telephone: '+52-55-5532-1985',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Xochicalco 556, Colonia Vértiz Narvarte, Alcaldía Benito Juárez',
      addressLocality: 'Ciudad de México',
      addressRegion: 'CDMX',
      postalCode: '03600',
      addressCountry: 'MX',
    },
  };

  if (isHome) {
    return {
      '@context': 'https://schema.org',
      '@graph': [
        org,
        {
          '@type': 'WebSite',
          '@id': `${SITE_URL}/#website`,
          url: `${SITE_URL}/`,
          name: 'Blegam Corp',
          publisher: { '@id': `${SITE_URL}/#organization` },
          inLanguage: 'es-MX',
        },
      ],
    };
  }

  if (landing) {
    return {
      '@context': 'https://schema.org',
      '@graph': [
        org,
        {
          '@type': 'Service',
          name: landing.titulo || landing.fullPhrase,
          description,
          url: canonicalUrl,
          provider: { '@id': `${SITE_URL}/#organization` },
          areaServed: {
            '@type': 'Place',
            name:
              landing.estado && landing.estado !== landing.ciudad
                ? `${landing.ciudad}, ${landing.estado}, México`
                : `${landing.ciudad}, México`,
          },
        },
      ],
    };
  }

  return {
    '@context': 'https://schema.org',
    '@graph': [
      org,
      {
        '@type': 'WebPage',
        url: canonicalUrl,
        name: title,
        description,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: { '@id': `${SITE_URL}/#organization` },
        inLanguage: 'es-MX',
      },
    ],
  };
}

function renderRouteHtml(cleanTemplate, {
  routePath,
  canonicalPath,
  title,
  description,
  h1,
  paragraphs = [],
  landing = null,
}) {
  const canonicalUrl = buildCanonicalUrl(canonicalPath);
  const isHome = routePath === '/';
  const jsonLd = buildJsonLd({ canonicalUrl, title, description, isHome, landing });

  const headBlock = [
    `    <title data-rh="true">${escapeHtml(title)}</title>`,
    `    <meta name="description" content="${escapeAttr(description)}" data-rh="true" />`,
    `    <link rel="canonical" href="${escapeAttr(canonicalUrl)}" data-rh="true" />`,
    `    <meta property="og:title" content="${escapeAttr(title)}" data-rh="true" />`,
    `    <meta property="og:description" content="${escapeAttr(description)}" data-rh="true" />`,
    `    <meta property="og:type" content="website" data-rh="true" />`,
    `    <meta property="og:url" content="${escapeAttr(canonicalUrl)}" data-rh="true" />`,
    `    <meta property="og:site_name" content="BLEGAM" data-rh="true" />`,
    `    <meta name="twitter:card" content="summary_large_image" data-rh="true" />`,
    `    <meta name="twitter:title" content="${escapeAttr(title)}" data-rh="true" />`,
    `    <meta name="twitter:description" content="${escapeAttr(description)}" data-rh="true" />`,
    `    <script id="blegam-jsonld" type="application/ld+json">${safeJson(jsonLd)}</script>`,
    ...(landing
      ? [`    <script id="blegam-prerender-landing" type="application/json">${safeJson(landing)}</script>`]
      : []),
  ].join('\n');

  let html = cleanTemplate.replace('</head>', `${headBlock}\n  </head>`);

  if (!isHome && h1) {
    const cleanParagraphs = paragraphs.filter(Boolean);
    const bodySemantic = [
      '<main>',
      `<h1>${escapeHtml(h1)}</h1>`,
      ...cleanParagraphs.map((p) => `<p>${escapeHtml(p)}</p>`),
      '</main>',
    ].join('');
    html = html.replace('<div id="root"></div>', `<div id="root">${bodySemantic}</div>`);
  }

  return html;
}

function writeHtmlForRoute(routePath, html) {
  const outFile =
    routePath === '/'
      ? path.join(DIST_DIR, 'index.html')
      : path.join(DIST_DIR, ...routePath.replace(/^\/+|\/+$/g, '').split('/'), 'index.html');

  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, html, 'utf8');
}

async function main() {
  const indexHtmlPath = path.join(DIST_DIR, 'index.html');
  if (!fs.existsSync(indexHtmlPath)) {
    throw new Error(`dist/index.html not found at ${indexHtmlPath}. Run "vite build" first.`);
  }

  const rawTemplate = fs.readFileSync(indexHtmlPath, 'utf8');
  const cleanTemplate = stripExistingSeoTags(rawTemplate);

  let staticCount = 0;
  for (const route of STATIC_ROUTES) {
    const html = renderRouteHtml(cleanTemplate, {
      routePath: route.routePath,
      canonicalPath: route.canonicalPath,
      title: route.title,
      description: route.description,
      h1: route.h1,
      paragraphs: [route.lead],
    });
    writeHtmlForRoute(route.routePath, html);
    staticCount++;
  }

  const landings = await collectAllDynamicLandings();
  let dynamicFilesCount = 0;

  for (const landing of landings) {
    const canonicalPath = `/ciudades/${encodeURIComponent(landing.slug)}`;
    const paragraphs = [
      landing.excerpt || landing.seoDescription,
      landing.parrafoSeo || '',
    ].filter(Boolean);

    // Primary canonical route matching api/sitemap-*.js (/ciudades/:slug)
    const primaryRoute = `/ciudades/${landing.slug}`;
    const html = renderRouteHtml(cleanTemplate, {
      routePath: primaryRoute,
      canonicalPath,
      title: landing.seoTitle,
      description: landing.seoDescription,
      h1: landing.titulo || landing.fullPhrase,
      paragraphs,
      landing,
    });
    writeHtmlForRoute(primaryRoute, html);
    dynamicFilesCount++;

    // Secondary alias routes supported in App.jsx (/masod/:slug and /control-de-accesos/:slug)
    if (landing.type === 'masod') {
      writeHtmlForRoute(`/masod/${landing.slug}`, html);
      dynamicFilesCount++;
    } else if (landing.type === 'accesos') {
      writeHtmlForRoute(`/control-de-accesos/${landing.slug}`, html);
      dynamicFilesCount++;
    }
  }

  console.log(
    `[prerender-seo] Done! Generated ${staticCount} static HTML pages + ${dynamicFilesCount} dynamic landing HTML pages (${staticCount + dynamicFilesCount} total index.html files).`
  );
}

main().catch((err) => {
  console.error('[prerender-seo] Fatal error:', err);
  process.exit(1);
});
