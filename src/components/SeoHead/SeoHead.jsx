import { Helmet } from 'react-helmet-async';

const SITE_URL = 'https://www.blegam.com';

function buildCanonicalUrl(path = '/') {
  if (!path || path === '/') return `${SITE_URL}/`;
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${SITE_URL}${cleanPath.replace(/\/+$/, '')}`;
}

export default function SeoHead({
  title,
  description,
  canonicalPath = '/',
  ogType = 'website',
}) {
  const canonicalUrl = buildCanonicalUrl(canonicalPath);

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonicalUrl} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:type" content={ogType} />
      <meta property="og:site_name" content="BLEGAM" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
    </Helmet>
  );
}
