import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import SeoHead from '../components/SeoHead/SeoHead';
import { fetchLandingBySlug } from '../lib/landingService';
import { useSetLanding } from '../context/LandingContext';
import Home from './Home';
import SalasOralidad from './SalasOralidad';
import ControlAccesos from './ControlAccesos';
import Masod from './Masod';

function getPrerenderedLanding(targetSlug) {
  if (typeof window === 'undefined' || !targetSlug) return null;
  try {
    if (window.__BLEGAM_PRERENDER__ && window.__BLEGAM_PRERENDER__.slug === targetSlug) {
      return window.__BLEGAM_PRERENDER__;
    }
    const el = document.getElementById('blegam-prerender-landing');
    if (el && el.textContent) {
      const parsed = JSON.parse(el.textContent);
      if (parsed && parsed.slug === targetSlug) {
        window.__BLEGAM_PRERENDER__ = parsed;
        return parsed;
      }
    }
  } catch {
    // Ignore malformed prerender payload and fall back to live fetch
  }
  return null;
}

export default function LandingPage() {
  const { slug } = useParams();
  const [landing, setLanding] = useState(() => getPrerenderedLanding(slug));
  const [loading, setLoading] = useState(() => !getPrerenderedLanding(slug));
  const [notFound, setNotFound] = useState(false);
  const [prevSlug, setPrevSlug] = useState(slug);

  if (slug !== prevSlug) {
    const prerendered = getPrerenderedLanding(slug);
    setPrevSlug(slug);
    setLanding(prerendered);
    setLoading(!prerendered);
    setNotFound(false);
  }

  useEffect(() => {
    if (getPrerenderedLanding(slug)) {
      return undefined;
    }

    let cancelled = false;

    async function load() {
      try {
        const data = await fetchLandingBySlug(slug);
        if (cancelled) return;
        if (data) {
          setLanding(data);
        } else {
          setNotFound(true);
        }
      } catch (err) {
        console.error('Error loading landing:', err);
        if (!cancelled) setNotFound(true);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [slug]);

  // Register landing data in global context
  useSetLanding(landing);

  if (loading) {
    return (
      <main className="landing-loading" style={{ minHeight: '80vh', display: 'grid', placeItems: 'center' }}>
        <div style={{ textAlign: 'center' }}>
          <div className="zones-spinner" />
          <p style={{ color: 'var(--text-secondary)' }}>Cargando zona de servicio...</p>
        </div>
      </main>
    );
  }

  if (notFound || !landing) {
    return (
      <main className="landing-404" style={{ minHeight: '80vh', display: 'grid', placeItems: 'center' }}>
        <div style={{ textAlign: 'center', padding: '40px 20px' }}>
          <h1 style={{ fontSize: '4rem', color: 'var(--text-primary)', marginBottom: '16px' }}>404</h1>
          <h2 style={{ fontSize: '1.5rem', color: 'var(--text-secondary)', marginBottom: '24px' }}>Zona no encontrada</h2>
          <p style={{ color: 'var(--text-tertiary)', marginBottom: '32px', maxWidth: '400px', margin: '0 auto 32px' }}>
            La delegación, municipio o estado que buscas no está en nuestro catálogo de zonas activas.
          </p>
          <Link to="/zonas" className="btn btn-primary" style={{ display: 'inline-flex' }}>
            Ver todas las zonas
          </Link>
        </div>
      </main>
    );
  }

  return (
    <>
      <SeoHead
        title={landing.seoTitle}
        description={landing.seoDescription}
        canonicalPath={`/ciudades/${encodeURIComponent(landing.slug)}`}
      />

      {/* Renders the appropriate layout which will dynamically consume the active landing context */}
      {landing.type === 'masod' ? (
        <Masod landing={landing} />
      ) : landing.type === 'salas' ? (
        <SalasOralidad landing={landing} />
      ) : landing.type === 'accesos' ? (
        <ControlAccesos landing={landing} />
      ) : (
        <Home landing={landing} />
      )}
    </>
  );
}
