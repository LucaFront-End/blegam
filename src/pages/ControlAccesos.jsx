import { Helmet } from 'react-helmet-async';
import {
  CheckCircle2,
  ArrowRight,
  Shield,
  ScanFace,
  MessageCircle,
} from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { useLanding } from '../context/LandingContext';
import { controlAccesosData } from '../data/content';
import AccessComparisonInteractive from '../components/AccessComparisonInteractive/AccessComparisonInteractive';
import AccessSolutionsInteractive from '../components/AccessSolutionsInteractive/AccessSolutionsInteractive';
import AccessEnvironmentsInteractive from '../components/AccessEnvironmentsInteractive/AccessEnvironmentsInteractive';
import AccessFlowStickyTimeline from '../components/AccessFlowStickyTimeline/AccessFlowStickyTimeline';
import AccessBenefitsROICalculator from '../components/AccessBenefitsROICalculator/AccessBenefitsROICalculator';
import DynamicLandingFaq from '../components/DynamicLandingFaq/DynamicLandingFaq';
import './ControlAccesos.css';

export default function ControlAccesos({ landing: propLanding }) {
  const contextLanding = useLanding();
  const landing = propLanding || contextLanding;

  // Scroll reveal refs
  const heroRef = useScrollReveal();
  const introRef = useScrollReveal();
  const solutionsRef = useScrollReveal();
  const envRef = useScrollReveal();
  const howRef = useScrollReveal();
  const benefitsRef = useScrollReveal();
  const ctaRef = useScrollReveal();

  const primaryCtaUrl = landing && landing.whatsappUrl ? landing.whatsappUrl : 'https://wa.link/nf8gq3';
  const pageTitle = landing ? (landing.titulo || landing.frase || landing.seoTitle) : 'Sistemas de Control de Acceso para Empresas e Instituciones';
  const pageExcerpt = landing ? (landing.excerpt || landing.seoDescription) : controlAccesosData.hero.excerpt;
  const pageSeoTitle = landing ? (landing.seoTitle || landing.titulo || landing.frase) : 'Sistemas de Control de Acceso para Empresas e Instituciones | BLEGAM Corp';
  const pageSeoDesc = landing ? (landing.seoDescription || landing.excerpt) : 'Sistemas integrales de control de acceso: torniquetes, riel, tarjetas RFID y biométricos de huella y rostro. Soluciones para edificios, oficinas, bancos, gobierno y escuelas.';

  const zona = landing?.zonaClean || landing?.ciudad || landing?.estado || '';
  const frase = landing?.fraseClean || 'Control de Accesos para Empresas';
  const stateSuffix =
    landing && landing.estado && landing.estado.toLowerCase() !== zona.toLowerCase()
      ? `, ${landing.estado}`
      : '';
  const heroBadgeText = landing
    ? `Cobertura: ${zona}${stateSuffix}`
    : controlAccesosData.hero.badge;

  const accesosFaqs = landing
    ? [
        {
          question: `¿Qué soluciones ofrece BLEGAM relacionadas con ${frase} en ${zona}?`,
          answer: `En BLEGAM Corp ofrecemos soluciones integrales de seguridad relacionadas con ${frase} en ${zona}. Contamos con sistemas de control de acceso mediante torniquetes, sistemas de riel, tarjetas RFID, lectores de huella digital y reconocimiento facial. Diseñamos soluciones adaptadas a las necesidades de seguridad y operación de cada empresa o institución.`,
        },
        {
          question: `¿Qué beneficios ofrecen las soluciones de BLEGAM relacionadas con ${frase} en ${zona}?`,
          answer: `Nuestras soluciones relacionadas con ${frase} en ${zona} permiten mejorar la seguridad de las instalaciones, administrar permisos de ingreso, automatizar el registro de entradas y salidas, restringir el acceso a áreas específicas y monitorear los movimientos del personal y visitantes en tiempo real.`,
        },
        {
          question: `¿BLEGAM ofrece servicios de instalación e integración relacionados con ${frase} en ${zona}?`,
          answer: `Sí. En BLEGAM Corp ofrecemos servicios de instalación, configuración e integración tecnológica para proyectos relacionados con ${frase} en ${zona}. Nuestro equipo analiza la infraestructura existente y los requerimientos de seguridad para implementar soluciones que puedan integrarse con sistemas de videovigilancia CCTV y plataformas de administración de accesos, según las necesidades del proyecto.`,
        },
        {
          question: `¿Qué tipos de empresas e instituciones pueden contratar soluciones relacionadas con ${frase} en ${zona}?`,
          answer: `Las soluciones de BLEGAM Corp relacionadas con ${frase} en ${zona} pueden adaptarse a oficinas, edificios corporativos, instituciones gubernamentales, bancos, escuelas, universidades, parques industriales y otras instalaciones que requieren administrar y proteger el acceso de empleados, proveedores y visitantes.`,
        },
        {
          question: `¿Cómo solicitar una cotización relacionada con ${frase} en ${zona}?`,
          answer: `Para solicitar una cotización relacionada con ${frase} en ${zona}, puedes contactar directamente al equipo de especialistas de BLEGAM Corp. Evaluaremos el número de accesos, el flujo de personas, las tecnologías requeridas y las características de tus instalaciones para desarrollar una propuesta personalizada de seguridad y control de accesos.`,
        },
      ]
    : [];

  return (
    <main className="page-control-accesos">
      {!landing && (
        <Helmet>
          <title>{pageSeoTitle}</title>
          <meta name="description" content={pageSeoDesc} />
          <meta property="og:title" content={pageSeoTitle} />
          <meta property="og:description" content={pageSeoDesc} />
        </Helmet>
      )}

      {/* ─── 1. HERO ─── */}
      <section className="accesos-hero" ref={heroRef}>
        <div className="hero-glow-bg" />
        <div className="container reveal" style={{ position: 'relative', zIndex: 10 }}>
          <div className="hero-grid">
            <div className="hero-text-content">
              <span className="hero-badge">
                <span className="hero-badge-dot" />
                {heroBadgeText}
              </span>
              <span className="hero-hook-tag">{controlAccesosData.hero.hook}</span>
              <h1 className="hero-h1-title">
                {pageTitle}
              </h1>
              <p className="hero-excerpt">
                {pageExcerpt}
              </p>
              <div className="hero-actions">
                <a href={primaryCtaUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-lg">
                  {controlAccesosData.hero.ctaPrimary} <ArrowRight size={18} className="ml-1" />
                </a>
                <a href="#soluciones" className="btn btn-outline btn-lg">
                  {controlAccesosData.hero.ctaSecondary}
                </a>
              </div>
            </div>

            {/* Interactive Terminal Badge Simulator Card */}
            <div className="hero-visual-card">
              <div className="badge-simulator">
                <div className="badge-header">
                  <div className="badge-chip">
                    <Shield size={20} className="text-accent" />
                    <span>BLEGAM ACCESS CONTROL</span>
                  </div>
                  <span className="live-status">LIVE MONITOR</span>
                </div>
                
                <div className="badge-scanner-box">
                  <div className="scanner-line" />
                  <ScanFace size={64} className="scanner-icon" />
                  <div className="scan-target">
                    <span className="scan-corner top-left" />
                    <span className="scan-corner top-right" />
                    <span className="scan-corner bottom-left" />
                    <span className="scan-corner bottom-right" />
                  </div>
                </div>

                <div className="badge-details">
                  <div className="badge-row">
                    <span className="detail-label">AUTENTICACIÓN</span>
                    <span className="detail-val text-accent font-bold">BIOMÉTRICA + RFID</span>
                  </div>
                  <div className="badge-row">
                    <span className="detail-label">TIEMPO RESPUESTA</span>
                    <span className="detail-val font-mono">&lt; 0.2 seg</span>
                  </div>
                  <div className="badge-row">
                    <span className="detail-label">ESTADO DE ACCESO</span>
                    <span className="badge-granted">
                      <CheckCircle2 size={14} className="mr-1 inline-block" /> PERMITIDO
                    </span>
                  </div>
                </div>

                <div className="badge-footer-tags">
                  <span className="tag-pill">Torniquetes</span>
                  <span className="tag-pill">Riel</span>
                  <span className="tag-pill">Tarjetas</span>
                  <span className="tag-pill">Huella/Rostro</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 2. SEGURIDAD QUE COMIENZA DESDE EL ACCESO (COMPARATIVA DENSIDAD & RENDIMIENTO) ─── */}
      <section className="accesos-intro-section" ref={introRef}>
        <div className="container reveal">
          <AccessComparisonInteractive />
        </div>
      </section>

      {/* ─── 3. SOLUCIONES DE CONTROL DE ACCESO (SHOWCASE HOLOGRÁFICO 3D) ─── */}
      <section className="accesos-solutions-section" ref={solutionsRef} id="soluciones">
        <div className="container reveal">
          <AccessSolutionsInteractive />
        </div>
      </section>

      {/* ─── 4. UNA SOLUCIÓN PARA CADA ENTORNO (SIMULADOR ARQUITECTÓNICO DE SECTORES) ─── */}
      <section className="accesos-env-section" ref={envRef}>
        <div className="container reveal">
          <AccessEnvironmentsInteractive />
        </div>
      </section>

      {/* ─── 5. ¿CÓMO FUNCIONA? (TIMELINE INTERACTIVA STICKY SCROLL) ─── */}
      <section className="accesos-how-section" ref={howRef}>
        <div className="container">
          <AccessFlowStickyTimeline />
        </div>
      </section>

      {/* ─── 6. MUCHO MÁS QUE ABRIR UNA PUERTA (SIMULADOR DE ROI & BENEFICIOS ESTRATÉGICOS) ─── */}
      <section className="accesos-benefits-section" ref={benefitsRef}>
        <div className="container reveal">
          <AccessBenefitsROICalculator />
        </div>
      </section>

      {/* ─── DYNAMIC FAQ ACCORDION (when rendered on /ciudades/:slug) ─── */}
      {landing && (
        <DynamicLandingFaq
          frase={frase}
          zona={zona}
          parrafoSeo={landing.parrafoSeo}
          items={accesosFaqs}
        />
      )}

      {/* ─── 7. CTA FINAL Y CIERRE ─── */}
      <section className="accesos-cta-section" ref={ctaRef} id="contacto">
        <div className="container reveal">
          <div className="cta-banner-box text-center">
            <span className="badge badge-accent mb-3">Cotización & Levantamiento en Sitio</span>
            <h2 className="cta-banner-title">
              {landing ? (
                <>
                  ¿Buscas soluciones relacionadas con{' '}
                  <span className="accent-gradient">
                    {frase} en {zona}
                  </span>
                  ?
                </>
              ) : (
                <>
                  Controla tus accesos. <span className="accent-gradient">Fortalece tu seguridad.</span>
                </>
              )}
            </h2>
            <p className="cta-banner-desc">
              {landing
                ? `Protege tus instalaciones con BLEGAM Corp. Somos especialistas en soluciones tecnológicas de seguridad y control de accesos para empresas e instituciones. Solicita asesoría especializada y una cotización personalizada relacionada con ${frase} en ${zona}.`
                : 'Protege tu infraestructura con la tecnología e ingeniería llave en mano de BLEGAM. Asesoría y levantamiento inicial sin costo en todo México.'}
            </p>

            <div className="cta-banner-actions">
              <a href={primaryCtaUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-lg">
                {landing ? 'Solicitar cotización' : 'Solicitar Cotización y Levantamiento'}{' '}
                <ArrowRight size={20} className="ml-1" />
              </a>
              <a href={primaryCtaUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-lg flex items-center justify-center">
                <MessageCircle size={20} className="mr-2 text-emerald-400" />
                {landing ? 'Contactar a un especialista' : 'Asesoría Inmediata por WhatsApp'}
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
