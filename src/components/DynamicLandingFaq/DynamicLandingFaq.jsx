import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { ChevronDown } from 'lucide-react';
import './DynamicLandingFaq.css';

export default function DynamicLandingFaq({ frase, zona, parrafoSeo, items = [] }) {
  const [openIndex, setOpenIndex] = useState(0);

  if (!items || items.length === 0) return null;

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <section className="dlf-section" id="preguntas-frecuentes">
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </Helmet>

      <div className="container">
        <div className="dlf-layout">
          <div className="dlf-header">
            <span className="section-label">Preguntas Frecuentes</span>
            <h2 className="dlf-title">
              Preguntas frecuentes sobre{' '}
              <span className="accent-gradient">
                {frase} en {zona}
              </span>
            </h2>
            <p className="dlf-subtitle">
              {parrafoSeo || `Respuestas técnicas y operativas sobre implementación, alcances y soporte para tu proyecto en ${zona}.`}
            </p>
          </div>

          <div className="dlf-list">
            {items.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={idx}
                  className={`dlf-item ${isOpen ? 'is-open' : ''}`}
                >
                  <button
                    type="button"
                    className="dlf-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  >
                    <span className="dlf-index">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="dlf-question">{item.question}</span>
                    <ChevronDown size={18} className="dlf-chevron" />
                  </button>

                  {isOpen && (
                    <div className="dlf-answer">
                      <p>{item.answer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
