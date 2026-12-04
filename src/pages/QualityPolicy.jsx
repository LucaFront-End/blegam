import { useState, useEffect, useCallback } from 'react';
import { Helmet } from 'react-helmet-async';
import { Award, RefreshCw, AlertCircle } from 'lucide-react';
import { fetchQualityPolicy } from '../lib/qualityPolicyService';
import './QualityPolicy.css';

function mapAlignment(alignment) {
  switch (alignment) {
    case 'CENTER':
      return 'center';
    case 'RIGHT':
      return 'right';
    case 'JUSTIFY':
      return 'justify';
    default:
      return undefined;
  }
}

function getPlainText(nodes = []) {
  return nodes
    .map((n) => {
      if (n.type === 'TEXT') return n.textData?.text || '';
      if (Array.isArray(n.nodes)) return getPlainText(n.nodes);
      return '';
    })
    .join('')
    .trim();
}

function renderTextNode(node, key) {
  let content = node.textData?.text ?? '';
  if (!content) return null;

  const decorations = node.textData?.decorations || [];
  let element = content;

  for (const dec of decorations) {
    if (dec.type === 'BOLD') {
      element = <strong>{element}</strong>;
    } else if (dec.type === 'ITALIC') {
      element = <em>{element}</em>;
    } else if (dec.type === 'UNDERLINE') {
      element = <u>{element}</u>;
    } else if (dec.type === 'LINK' && dec.linkData?.link?.url) {
      const url = dec.linkData.link.url;
      if (/^https?:\/\//i.test(url) || url.startsWith('/')) {
        element = (
          <a href={url} target="_blank" rel="noopener noreferrer" className="qp-link">
            {element}
          </a>
        );
      }
    }
  }

  return <span key={key}>{element}</span>;
}

function renderRichNodes(nodes = []) {
  return nodes.map((node, idx) => renderRichNode(node, node.id || `node-${idx}`));
}

function renderRichNode(node, key) {
  if (!node) return null;

  switch (node.type) {
    case 'TEXT':
      return renderTextNode(node, key);

    case 'HEADING': {
      const level = Math.min(Math.max(node.headingData?.level || 2, 2), 4);
      const Tag = `h${level}`;
      const textAlign = mapAlignment(node.headingData?.textStyle?.textAlignment);
      return (
        <Tag key={key} className="qp-heading" style={textAlign ? { textAlign } : undefined}>
          {renderRichNodes(node.nodes)}
        </Tag>
      );
    }

    case 'PARAGRAPH': {
      const childrenNodes = node.nodes || [];
      if (childrenNodes.length === 0) {
        return null;
      }

      const firstNode = childrenNodes[0];
      const firstText = firstNode?.type === 'TEXT' ? firstNode.textData?.text || '' : '';
      if (firstText.startsWith('- ')) {
        const strippedFirst = {
          ...firstNode,
          textData: {
            ...firstNode.textData,
            text: firstText.slice(2),
          },
        };
        const updatedChildren = [strippedFirst, ...childrenNodes.slice(1)];
        return (
          <div key={key} className="qp-bullet-item">
            <span className="qp-bullet-dot" aria-hidden="true" />
            <p className="qp-paragraph">{renderRichNodes(updatedChildren)}</p>
          </div>
        );
      }

      const textAlign = mapAlignment(node.paragraphData?.textStyle?.textAlignment);
      return (
        <p key={key} className="qp-paragraph" style={textAlign ? { textAlign } : undefined}>
          {renderRichNodes(childrenNodes)}
        </p>
      );
    }

    case 'BULLETED_LIST':
      return (
        <ul key={key} className="qp-list">
          {renderRichNodes(node.nodes)}
        </ul>
      );

    case 'ORDERED_LIST':
      return (
        <ol key={key} className="qp-list qp-list-ordered">
          {renderRichNodes(node.nodes)}
        </ol>
      );

    case 'LIST_ITEM':
      return <li key={key}>{renderRichNodes(node.nodes)}</li>;

    case 'DIVIDER':
      return <hr key={key} className="qp-divider" />;

    case 'BLOCKQUOTE':
      return (
        <blockquote key={key} className="qp-quote">
          {renderRichNodes(node.nodes)}
        </blockquote>
      );

    default:
      if (Array.isArray(node.nodes) && node.nodes.length > 0) {
        return <div key={key}>{renderRichNodes(node.nodes)}</div>;
      }
      return null;
  }
}

function sanitizeHtml(rawHtml) {
  if (!rawHtml || typeof DOMParser === 'undefined') return '';
  const doc = new DOMParser().parseFromString(rawHtml, 'text/html');
  doc.querySelectorAll('script, iframe, object, embed, style').forEach((el) => el.remove());
  doc.querySelectorAll('*').forEach((el) => {
    for (const attr of Array.from(el.attributes)) {
      if (attr.name.toLowerCase().startsWith('on')) {
        el.removeAttribute(attr.name);
      }
      if (
        (attr.name.toLowerCase() === 'href' || attr.name.toLowerCase() === 'src') &&
        /^\s*javascript:/i.test(attr.value)
      ) {
        el.removeAttribute(attr.name);
      }
    }
  });
  return doc.body.innerHTML;
}

function formatDateEs(isoString) {
  if (!isoString) return null;
  const parsed = new Date(isoString);
  if (Number.isNaN(parsed.getTime())) return null;
  return new Intl.DateTimeFormat('es-MX', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(parsed);
}

export default function QualityPolicy() {
  const [policy, setPolicy] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    let active = true;

    fetchQualityPolicy()
      .then((data) => {
        if (!active) return;
        if (!data) {
          setError(true);
        } else {
          setPolicy(data);
          setError(false);
        }
      })
      .catch((err) => {
        console.error('Error loading Política de Calidad:', err);
        if (active) setError(true);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [retryCount]);

  const handleRetry = useCallback(() => {
    setLoading(true);
    setError(false);
    setRetryCount((c) => c + 1);
  }, []);

  const title = policy?.title || 'Política de Calidad';
  const formattedDate = formatDateEs(policy?.updatedDate);

  // If the first node in Wix Rich Content duplicates the page title, keep it out of the body
  const richNodes = policy?.richContent?.nodes || [];
  const firstNodeIsTitle =
    richNodes.length > 0 &&
    richNodes[0].type === 'HEADING' &&
    getPlainText(richNodes[0].nodes).toLowerCase() === title.toLowerCase();
  const displayNodes = firstNodeIsTitle ? richNodes.slice(1) : richNodes;

  return (
    <main className="page-quality-policy">
      <Helmet>
        <title>{title} | Blegam Corp</title>
        <meta
          name="description"
          content="Conoce la Política de Calidad de Blegam Corp y nuestro compromiso con la mejora continua y la excelencia en soluciones tecnológicas."
        />
      </Helmet>

      {/* ─── HERO HEADER ─── */}
      <section className="qp-hero">
        <div className="qp-hero-bg">
          <div className="qp-hero-gradient" />
          <div className="qp-hero-grid" />
          <div
            className="glow-orb blue"
            style={{ width: '400px', height: '400px', top: '-100px', right: '-100px' }}
          />
        </div>

        <div className="container">
          <span className="section-label">Sistema de Gestión de la Calidad</span>
          <h1 className="qp-title">{title}</h1>
          <p className="qp-subtitle">
            Nuestro compromiso institucional con la excelencia técnica, la satisfacción de nuestros clientes y la mejora continua.
          </p>
          {formattedDate && (
            <div className="qp-meta">
              <span>Última actualización: {formattedDate}</span>
            </div>
          )}
        </div>
      </section>

      {/* ─── DOCUMENT CONTENT ─── */}
      <section className="qp-content-section">
        <div className="container">
          {loading ? (
            <div className="qp-state-card card-glass">
              <div className="qp-spinner" />
              <p>Cargando Política de Calidad...</p>
            </div>
          ) : error ? (
            <div className="qp-state-card card-glass">
              <AlertCircle size={40} className="qp-error-icon" />
              <h3>No pudimos cargar el documento</h3>
              <p>Por favor verifica tu conexión e intenta nuevamente.</p>
              <button type="button" onClick={handleRetry} className="btn btn-primary qp-retry-btn">
                <RefreshCw size={16} />
                <span>Reintentar</span>
              </button>
            </div>
          ) : (
            <article className="qp-document card-glass">
              <div className="qp-doc-header">
                <Award className="qp-doc-icon" size={28} />
                <h2>{title}</h2>
              </div>

              {displayNodes.length > 0 ? (
                <div className="qp-rich-body">{renderRichNodes(displayNodes)}</div>
              ) : (
                <div
                  className="qp-html-body"
                  dangerouslySetInnerHTML={{ __html: sanitizeHtml(policy?.htmlContent) }}
                />
              )}
            </article>
          )}
        </div>
      </section>
    </main>
  );
}
