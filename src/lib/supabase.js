// Zero-dependency Supabase REST client for dynamic landing collections
const DEFAULT_SUPABASE_URL = 'https://qjypeuzvyesbbqigtkvx.supabase.co';
const DEFAULT_SUPABASE_KEY = 'sb_publishable_iQznYI8waLuqWmHLFTv87w_Zb2Jo54z';

export const SUPABASE_URL =
  import.meta.env?.NEXT_PUBLIC_SUPABASE_URL ||
  import.meta.env?.VITE_SUPABASE_URL ||
  DEFAULT_SUPABASE_URL;

export const SUPABASE_PUBLISHABLE_KEY =
  import.meta.env?.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
  import.meta.env?.VITE_SUPABASE_PUBLISHABLE_KEY ||
  DEFAULT_SUPABASE_KEY;

export const SUPABASE_TABLES = {
  masod: 'LANDING DE MASOD',
  accesos: 'Landing Control de Accesos',
};

function getSupabaseHeaders() {
  const headers = {
    apikey: SUPABASE_PUBLISHABLE_KEY,
    Accept: 'application/json',
  };

  // Legacy anon JWT keys use Authorization Bearer; new sb_publishable_ keys use apikey only
  if (SUPABASE_PUBLISHABLE_KEY.startsWith('eyJ')) {
    headers.Authorization = `Bearer ${SUPABASE_PUBLISHABLE_KEY}`;
  }

  return headers;
}

/**
 * Fetch a single landing row from Supabase by exact Slug/slug match.
 */
export async function fetchSupabaseRowBySlug(tableName, slug) {
  if (!tableName || !slug) return null;

  const baseUrl = `${SUPABASE_URL.replace(/\/+$/, '')}/rest/v1/${encodeURIComponent(tableName)}`;
  const headers = getSupabaseHeaders();

  for (const col of ['Slug', 'slug']) {
    const queryUrl = `${baseUrl}?${col}=eq.${encodeURIComponent(slug)}&limit=1`;
    const res = await fetch(queryUrl, { headers, cache: 'no-store' });

    if (res.ok) {
      const rows = await res.json();
      return rows?.[0] || null;
    }

    if (res.status === 401 || res.status === 403) {
      console.warn(
        `[Supabase] Permiso denegado al consultar "${tableName}". Ejecuta GRANT SELECT y una política RLS de lectura pública para anon.`
      );
      return null;
    }

    // 400 usually indicates column casing mismatch (Slug vs slug); retry next column name
    if (res.status !== 400) {
      return null;
    }
  }

  return null;
}

/**
 * Fetch all rows from a Supabase table using 1000-row pagination.
 */
export async function fetchAllSupabaseRows(tableName) {
  if (!tableName) return [];

  const baseUrl = `${SUPABASE_URL.replace(/\/+$/, '')}/rest/v1/${encodeURIComponent(tableName)}`;
  const headers = getSupabaseHeaders();
  const pageSize = 1000;
  let offset = 0;
  const allRows = [];

  while (true) {
    const queryUrl = `${baseUrl}?select=*&limit=${pageSize}&offset=${offset}`;
    const res = await fetch(queryUrl, { headers, cache: 'no-store' });

    if (res.status === 401 || res.status === 403) {
      console.warn(
        `[Supabase] Permiso denegado al listar "${tableName}". Ejecuta GRANT SELECT y una política RLS de lectura pública para anon.`
      );
      return [];
    }

    if (!res.ok) {
      throw new Error(`Supabase HTTP ${res.status} querying ${tableName}`);
    }

    const batch = await res.json();
    if (!Array.isArray(batch) || batch.length === 0) break;

    allRows.push(...batch);
    if (batch.length < pageSize) break;
    offset += pageSize;
  }

  return allRows;
}
