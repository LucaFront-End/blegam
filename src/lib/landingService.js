import { wixClient } from './wix';
import {
  SUPABASE_TABLES,
  fetchSupabaseRowBySlug,
  fetchAllSupabaseRows,
} from './supabase';

const DEFAULT_WHATSAPP_PHONE = '525517390097';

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

  // Fallback: match case/accent-insensitive trailing " en <zona>"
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

// Map Supabase or Wix CMS item fields to the normalized schema used by the application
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

/**
 * Fetch a single landing by its slug from Supabase (MASOD & Control de Accesos) or Wix CMS.
 * Returns the normalized landing object or null if not found.
 */
export async function fetchLandingBySlug(slug) {
  if (!slug) return null;

  const [sbMasod, sbAccesos, wixHome, wixSalas, wixAccesos] = await Promise.allSettled([
    fetchSupabaseRowBySlug(SUPABASE_TABLES.masod, slug),
    fetchSupabaseRowBySlug(SUPABASE_TABLES.accesos, slug),
    wixClient.items.query('Landingprincipalciudades').eq('slug', slug).limit(1).find(),
    wixClient.items.query('LandingdeSalasdeJuiciosOrales').eq('slug', slug).limit(1).find(),
    wixClient.items.query('LandingControldeAcceso').eq('slug', slug).limit(1).find(),
  ]);

  if (sbMasod.status === 'fulfilled' && sbMasod.value) {
    return mapLandingItem(sbMasod.value, 'masod');
  }
  if (sbAccesos.status === 'fulfilled' && sbAccesos.value) {
    return mapLandingItem(sbAccesos.value, 'accesos');
  }
  if (wixHome.status === 'fulfilled' && wixHome.value?.items?.length > 0) {
    return mapLandingItem(wixHome.value.items[0], 'home');
  }
  if (wixSalas.status === 'fulfilled' && wixSalas.value?.items?.length > 0) {
    return mapLandingItem(wixSalas.value.items[0], 'salas');
  }
  if (wixAccesos.status === 'fulfilled' && wixAccesos.value?.items?.length > 0) {
    return mapLandingItem(wixAccesos.value.items[0], 'accesos');
  }

  return null;
}

/**
 * Fetch all landings across Supabase and Wix CMS, deduplicated by slug and sorted by state & city.
 */
export async function fetchAllLandings() {
  const [sbMasod, sbAccesos, wixHome, wixSalas, wixAccesos] = await Promise.allSettled([
    fetchAllSupabaseRows(SUPABASE_TABLES.masod),
    fetchAllSupabaseRows(SUPABASE_TABLES.accesos),
    wixClient.items.query('Landingprincipalciudades').limit(1000).find(),
    wixClient.items.query('LandingdeSalasdeJuiciosOrales').limit(1000).find(),
    wixClient.items.query('LandingControldeAcceso').limit(1000).find(),
  ]);

  const mapped = [
    ...(sbMasod.status === 'fulfilled' ? sbMasod.value.map((i) => mapLandingItem(i, 'masod')) : []),
    ...(sbAccesos.status === 'fulfilled'
      ? sbAccesos.value.map((i) => mapLandingItem(i, 'accesos'))
      : []),
    ...(wixHome.status === 'fulfilled'
      ? (wixHome.value?.items || []).map((i) => mapLandingItem(i, 'home'))
      : []),
    ...(wixSalas.status === 'fulfilled'
      ? (wixSalas.value?.items || []).map((i) => mapLandingItem(i, 'salas'))
      : []),
    ...(wixAccesos.status === 'fulfilled'
      ? (wixAccesos.value?.items || []).map((i) => mapLandingItem(i, 'accesos'))
      : []),
  ];

  const bySlug = new Map();
  for (const item of mapped) {
    if (item.slug && !bySlug.has(item.slug)) {
      bySlug.set(item.slug, item);
    }
  }

  return Array.from(bySlug.values()).sort((a, b) => {
    const stateCompare = (a.estado || '').localeCompare(b.estado || '');
    if (stateCompare !== 0) return stateCompare;
    return (a.ciudad || '').localeCompare(b.ciudad || '');
  });
}
