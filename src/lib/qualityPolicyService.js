import { wixClient } from './wix';

/**
 * Fetch the single-item "Política de Calidad" document from Wix CMS (PoliticadeCalidad).
 */
export async function fetchQualityPolicy() {
  const result = await wixClient.items
    .query('PoliticadeCalidad')
    .limit(1)
    .find();

  const item = result.items?.[0];
  if (!item) return null;

  const richContent = item.descripcin || item.descripcion || null;
  const hasRichNodes =
    richContent && Array.isArray(richContent.nodes) && richContent.nodes.length > 0;

  return {
    id: item._id,
    title: item.titulo || item.title || 'Política de Calidad',
    richContent: hasRichNodes ? richContent : null,
    htmlContent: item.poltica || item.politica || '',
    updatedDate: item._updatedDate || item._createdDate || null,
  };
}
