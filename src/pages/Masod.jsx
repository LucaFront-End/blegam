import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import {
  Play,
  Pause,
  Square,
  ShieldCheck,
  Video,
  FileText,
  Download,
  ArrowRight,
  MonitorPlay,
  Fingerprint,
} from 'lucide-react';
import './Masod.css';

const MATTERS = [
  {
    id: 'penal',
    label: 'Penal',
    expediente: 'CP-0418/2026',
    tribunal: 'Tribunal de Enjuiciamiento Unitario',
    audiencia: 'Audiencia Inicial · Control de Detención',
    sala: 'Sala Oral 04 · Sede Central',
  },
  {
    id: 'familiar',
    label: 'Familiar',
    expediente: 'EXP-1192/2026-F',
    tribunal: 'Juzgado Tercero de Oralidad Familiar',
    audiencia: 'Audiencia Preliminar · Guarda y Custodia',
    sala: 'Sala Familiar 02',
  },
  {
    id: 'laboral',
    label: 'Laboral',
    expediente: 'JL-0873/2026',
    tribunal: 'Tribunal Laboral Federal de Asuntos Individuales',
    audiencia: 'Audiencia de Juicio · Desahogo de Pruebas',
    sala: 'Sala Laboral 01',
  },
  {
    id: 'mercantil',
    label: 'Mercantil',
    expediente: 'OM-0529/2026',
    tribunal: 'Juzgado Segundo de Oralidad Mercantil',
    audiencia: 'Audiencia Ejecutiva Mercantil Oral',
    sala: 'Sala Mercantil 03',
  },
  {
    id: 'civil',
    label: 'Civil',
    expediente: 'OC-0214/2026',
    tribunal: 'Juzgado Primero Civil de Proceso Oral',
    audiencia: 'Audiencia de Alegatos y Sentencia',
    sala: 'Sala Civil 05',
  },
  {
    id: 'educativa',
    label: 'Educativa',
    expediente: 'SIM-2026-09',
    tribunal: 'Centro de Litigación y Capacitación Judicial',
    audiencia: 'Práctica de Interrogatorio y Objeciones',
    sala: 'Aula Magna de Juicios',
  },
];

const OPS_CHAPTERS = [
  {
    step: '01',
    tag: 'MULTIMATERIA',
    title: 'Una misma sala. Todas las materias.',
    desc: 'Penal, civil, familiar, laboral, mercantil o académica: el expediente adapta sus campos y reglas al instante.',
  },
  {
    step: '02',
    tag: 'INTERCALADO DE AUDIENCIAS',
    title: 'Pausa un juicio. Graba otro. Retoma en un solo video.',
    desc: 'Aprovecha cada minuto de la sala intercalando audiencias urgentes sin fragmentar el video original.',
  },
  {
    step: '03',
    tag: 'DOBLE EVIDENCIA Y VIDEOCONFERENCIA',
    title: 'Dos evidencias simultáneas y audiencias híbridas.',
    desc: 'Integra Microsoft Teams, Zoom o Google Meet junto con cámara de documentos y video dentro del mismo combo de grabación.',
  },
  {
    step: '04',
    tag: 'BLINDAJE Y VISTA PORTABLE',
    title: 'Inviolable en vivo. Portable sin red.',
    desc: 'Huella dinámica del usuario en pantalla contra filtraciones, copias con marca de agua institucional y reproducción offline autocontenida.',
  },
];

const DECK_CARDS = [
  {
    index: '01',
    label: '01 / ARQUITECTURA LIMPIA',
    title: 'Sin gabinetes ni mobiliario ajeno a la sala.',
    desc: 'Integración discreta con indicadores luminosos de grabación en estrado.',
    image: '/assets/images/masod/sala-integrada.jpg',
    alt: 'Sala de juicios orales equipada discretamente con MASOD 3.0 sin gabinetes externos',
  },
  {
    index: '02',
    label: '02 / OPERACIÓN TÁCTIL',
    title: 'Control total desde una superficie táctil.',
    desc: 'Gestión intuitiva de cámaras, audio y evidencias digitales sin curva técnica.',
    image: '/assets/images/masod/control-tactil.jpg',
    alt: 'Operación de evidencias digitales desde panel táctil y cámara de documentos en sala oral',
  },
  {
    index: '03',
    label: '03 / ESCALABILIDAD ACÚSTICA',
    title: 'Claridad vocal en cualquier dimensión de sala.',
    desc: 'Microfonía escalable y presentación nítida de pruebas digitales.',
    image: '/assets/images/masod/microfonia-escalable.jpg',
    alt: 'Microfonía profesional escalable en estrado de sala de juicios orales',
  },
  {
    index: '04',
    label: '04 / VERSATILIDAD ESPACIAL',
    title: 'De espacios reducidos a salas de alto impacto.',
    desc: 'Una misma plataforma adaptable a juzgados locales, salas magnas y aulas de litigación.',
    image: '/assets/images/masod/alto-impacto.jpg',
    alt: 'Sala de juicios orales de alto impacto equipada con ecosistema Blegam y MASOD',
  },
];

const HERO_AUDIO_BARS = [
  24, 48, 36, 68, 82, 54, 40, 76, 92, 62, 44, 70, 86, 52, 34, 64,
  78, 46, 58, 88, 72, 38, 60, 84, 50, 42, 74, 90, 56, 36, 62, 30,
];

const WHATSAPP_MASOD_URL = `https://api.whatsapp.com/send?phone=525541692770&text=${encodeURIComponent(
  'Hola, quisiera solicitar una demo del software MASOD® 3.0 para Salas de Juicios Orales.'
)}`;

export default function Masod() {
  const [activeChapter, setActiveChapter] = useState(0);
  const [selectedMatter, setSelectedMatter] = useState(MATTERS[0].id);
  const [heroProgress, setHeroProgress] = useState(0);
  const [isRecording, setIsRecording] = useState(true);

  const heroStageRef = useRef(null);
  const chapterRefs = useRef([]);

  // Smooth scroll-linked perspective transform on Hero MASOD 3.0 Browser Stage
  useEffect(() => {
    let rafId = null;

    const updateProgress = () => {
      rafId = null;
      const el = heroStageRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const raw = (vh * 0.9 - rect.top) / (vh * 0.65);
      const clamped = Math.max(0, Math.min(1, raw));
      setHeroProgress(clamped);
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    rafId = window.requestAnimationFrame(updateProgress);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Sticky Scroll #1: track active narrative chapter via IntersectionObserver
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute('data-chapter-idx'));
            if (!Number.isNaN(idx)) {
              setActiveChapter(idx);
            }
          }
        });
      },
      {
        rootMargin: '-38% 0px -38% 0px',
        threshold: 0.05,
      }
    );

    chapterRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToChapter = (idx) => {
    setActiveChapter(idx);
    const el = chapterRefs.current[idx];
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const currentMatter = MATTERS.find((m) => m.id === selectedMatter) || MATTERS[0];
  const rotateX = (1 - heroProgress) * 10;
  const stageScale = 0.94 + heroProgress * 0.06;

  return (
    <main className="page-masod">
      <Helmet>
        <title>MASOD® 3.0 | Software para Salas de Juicios Orales | Blegam Corp</title>
        <meta
          name="description"
          content="MASOD® 3.0 es la plataforma 100% web desarrollada por Blegam Corp para gestión, grabación multicámara, indexación y resguardo de Salas de Juicios Orales en México."
        />
      </Helmet>

      {/* ─── 1. SCULPTURAL HERO + SCROLL-LINKED PERSPECTIVE STAGE ─── */}
      <section className="masod-hero">
        <div className="masod-hero-glow" aria-hidden="true" />
        <div className="masod-hero-grid" aria-hidden="true" />

        <div className="container masod-hero-inner">
          <div className="masod-eyebrow">
            <span className="masod-pulse-dot" />
            <span>MASOD® 3.0 · REGISTRO IMPI · DESDE 2010</span>
          </div>

          <h1 className="masod-hero-title">
            El sistema operativo del
            <br />
            <span className="accent-gradient">juicio oral en México.</span>
          </h1>

          <p className="masod-hero-subtitle">
            Plataforma 100% web que graba, sincroniza y resguarda cada audiencia en tiempo real. Sin instalar nada. En cualquier sala.
          </p>

          <div className="masod-hero-actions">
            <Link to="/contacto?origen=masod" className="btn btn-primary">
              Solicitar Demo en Vivo <ArrowRight size={16} />
            </Link>
            <a href="#operacion" className="btn btn-outline">
              Explorar MASOD 3.0
            </a>
          </div>

          {/* Scroll-linked 3D perspective browser frame */}
          <div className="masod-stage-perspective" ref={heroStageRef}>
            <div
              className="masod-browser-frame"
              style={{
                transform: `perspective(1400px) rotateX(${rotateX.toFixed(2)}deg) scale(${stageScale.toFixed(4)})`,
              }}
            >
              <div className="masod-browser-bar">
                <div className="mb-dots" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>
                <div className="mb-url">
                  https://masod.tribunal.gob.mx · HTML5 Web Core · Cero Instalación
                </div>
                <div className="mb-rec-pill">
                  <span className="mb-rec-dot" />
                  <span>REC 00:42:18</span>
                </div>
              </div>

              <div className="masod-browser-viewport">
                <img
                  src="/assets/images/masod/sala-integrada.jpg"
                  alt="Transmisión en vivo de sala de juicios orales dentro de MASOD 3.0"
                  className="mb-live-photo"
                />
                <div className="mb-live-scrim" />

                {/* Anti-leak floating watermark */}
                <div className="mb-watermark">
                  <Fingerprint size={13} />
                  <span>HUELLA ACTIVA: JUEZ.SALA04 · CONTROL ANTIFILTRACIÓN</span>
                </div>

                {/* Top-right live channel badges */}
                <div className="mb-pip-strip">
                  <div className="mb-pip active">CAM 01 · JUEZ</div>
                  <div className="mb-pip">CAM 02 · FISCAL</div>
                  <div className="mb-pip">CAM 03 · DEFENSA</div>
                  <div className="mb-pip">EVIDENCIA 01</div>
                </div>

                {/* Bottom audio spectrum & sync bar */}
                <div className="mb-bottom-hud">
                  <div className="mb-hud-meta">
                    <span className="mb-hud-tag">MULTIMATERIA · PENAL</span>
                    <span className="mb-hud-sub">Carpeta CP-0418/2026 · Grabación Primaria Digital</span>
                  </div>
                  <div className="mb-spectrum" aria-hidden="true">
                    {HERO_AUDIO_BARS.map((height, i) => (
                      <span
                        key={i}
                        className="mb-spectrum-bar"
                        style={{
                          height: `${height}%`,
                          animationDelay: `${(i % 8) * 0.12}s`,
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Minimalist Hairline Fact Strip */}
          <div className="masod-fact-strip">
            <div className="masod-fact-item">
              <span className="masod-fact-value">2010</span>
              <span className="masod-fact-label">Activo desde la Reforma Penal</span>
            </div>
            <div className="masod-fact-item">
              <span className="masod-fact-value">HTML5</span>
              <span className="masod-fact-label">Windows, macOS, Linux, iOS y Android</span>
            </div>
            <div className="masod-fact-item">
              <span className="masod-fact-value">6 Materias</span>
              <span className="masod-fact-label">Penal, Civil, Familiar, Laboral, Mercantil y Educativa</span>
            </div>
            <div className="masod-fact-item">
              <span className="masod-fact-value">CJF + Estados</span>
              <span className="masod-fact-label">Operando a nivel federal y estatal</span>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 2. STICKY SCROLL #1: SPLIT NARRATIVE & MORPHING WORKSPACE ─── */}
      <section className="masod-sticky-ops" id="operacion">
        <div className="container masod-ops-grid">
          {/* Left: Scrolling Editorial Chapters */}
          <div className="masod-ops-steps">
            {OPS_CHAPTERS.map((chap, idx) => {
              const isActive = activeChapter === idx;
              return (
                <article
                  key={chap.step}
                  data-chapter-idx={idx}
                  ref={(el) => {
                    chapterRefs.current[idx] = el;
                  }}
                  className={`masod-ops-chapter ${isActive ? 'is-active' : ''}`}
                  onClick={() => scrollToChapter(idx)}
                >
                  <span className="masod-chapter-index">
                    {chap.step} · {chap.tag}
                  </span>
                  <h2 className="masod-chapter-title">{chap.title}</h2>
                  <p className="masod-chapter-desc">{chap.desc}</p>
                </article>
              );
            })}
          </div>

          {/* Right: Sticky Morphing MASOD 3.0 Live Workspace */}
          <div className="masod-ops-stage-wrap">
            <div className="masod-workspace">
              <header className="mw-topbar">
                <div className="mw-brand">
                  <span className="mw-brand-dot" />
                  <span>MASOD 3.0</span>
                  <span className="mw-version">WEB CORE</span>
                </div>
                <div className="mw-step-pills">
                  {OPS_CHAPTERS.map((c, idx) => (
                    <button
                      key={c.step}
                      type="button"
                      className={`mw-step-pill ${activeChapter === idx ? 'active' : ''}`}
                      onClick={() => scrollToChapter(idx)}
                    >
                      {c.step}
                    </button>
                  ))}
                </div>
              </header>

              <div className="mw-body">
                {/* STATE 01: MULTIMATERIA */}
                {activeChapter === 0 && (
                  <div className="mw-panel" key="panel-0">
                    <div className="mw-panel-eyebrow">REGISTRO DE AUDIENCIA · MULTIMATERIA</div>
                    <div className="mw-matter-tabs" role="tablist" aria-label="Materias compatibles">
                      {MATTERS.map((m) => (
                        <button
                          key={m.id}
                          type="button"
                          role="tab"
                          aria-selected={selectedMatter === m.id}
                          className={`mw-matter-tab ${selectedMatter === m.id ? 'active' : ''}`}
                          onClick={() => setSelectedMatter(m.id)}
                        >
                          {m.label}
                        </button>
                      ))}
                    </div>

                    <div className="mw-meta-grid">
                      <div className="mw-meta-row">
                        <span className="mw-meta-k">MATERIA ACTIVA</span>
                        <span className="mw-meta-v highlight">{currentMatter.label}</span>
                      </div>
                      <div className="mw-meta-row">
                        <span className="mw-meta-k">CARPETA / EXPEDIENTE</span>
                        <span className="mw-meta-v mono">{currentMatter.expediente}</span>
                      </div>
                      <div className="mw-meta-row">
                        <span className="mw-meta-k">TRIBUNAL</span>
                        <span className="mw-meta-v">{currentMatter.tribunal}</span>
                      </div>
                      <div className="mw-meta-row">
                        <span className="mw-meta-k">TIPO DE AUDIENCIA</span>
                        <span className="mw-meta-v">{currentMatter.audiencia}</span>
                      </div>
                      <div className="mw-meta-row">
                        <span className="mw-meta-k">DISPONIBILIDAD</span>
                        <span className="mw-meta-v ok">{currentMatter.sala} · Lista para Grabar</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* STATE 02: INTERCALADO DE AUDIENCIAS */}
                {activeChapter === 1 && (
                  <div className="mw-panel" key="panel-1">
                    <div className="mw-panel-eyebrow">CONTROL DE SALA · INTERCALADO INTELIGENTE</div>

                    <div className="mw-timeline-track">
                      <div className="mw-tl-block paused">
                        <div className="mw-tl-top">
                          <span>Audiencia 104/2026</span>
                          <span className="mw-tl-badge paused">EN PAUSA · 00:38:12</span>
                        </div>
                        <div className="mw-tl-bar">
                          <span style={{ width: '58%' }} />
                        </div>
                      </div>

                      <div className="mw-tl-block urgent">
                        <div className="mw-tl-top">
                          <span>Audiencia Urgente 109/2026</span>
                          <span className="mw-tl-badge urgent">GRABADA INTERCALADA</span>
                        </div>
                        <div className="mw-tl-bar">
                          <span style={{ width: '100%' }} />
                        </div>
                      </div>

                      <div className="mw-tl-block resumed">
                        <div className="mw-tl-top">
                          <span>Audiencia 104/2026 · Reanudada</span>
                          <span className="mw-tl-badge ok">1 SOLO VIDEO CONTINUO</span>
                        </div>
                        <div className="mw-tl-bar">
                          <span style={{ width: isRecording ? '86%' : '72%' }} />
                        </div>
                      </div>
                    </div>

                    <div className="mw-transport">
                      <button
                        type="button"
                        className={`mw-ctrl-btn ${isRecording ? 'rec' : ''}`}
                        onClick={() => setIsRecording(true)}
                      >
                        <Play size={14} /> Grabar
                      </button>
                      <button
                        type="button"
                        className={`mw-ctrl-btn ${!isRecording ? 'active' : ''}`}
                        onClick={() => setIsRecording(false)}
                      >
                        <Pause size={14} /> Pausar
                      </button>
                      <button
                        type="button"
                        className="mw-ctrl-btn"
                        onClick={() => setIsRecording(false)}
                      >
                        <Square size={14} /> Detener
                      </button>
                    </div>
                  </div>
                )}

                {/* STATE 03: DOBLE EVIDENCIA Y VIDEOCONFERENCIA */}
                {activeChapter === 2 && (
                  <div className="mw-panel" key="panel-2">
                    <div className="mw-panel-eyebrow">COMBO SINCRONIZADO · MULTICÁMARA + 2 EVIDENCIAS</div>

                    <div className="mw-combo-grid">
                      <div className="mw-combo-main">
                        <img
                          src="/assets/images/masod/sala-integrada.jpg"
                          alt="Cámara principal de sala"
                        />
                        <span className="mw-combo-cap">SALA PRINCIPAL · 4K</span>
                      </div>

                      <div className="mw-combo-side">
                        <div className="mw-combo-sub">
                          <img
                            src="/assets/images/masod/control-tactil.jpg"
                            alt="Cámara de documentos y control táctil"
                          />
                          <span className="mw-combo-cap">
                            <FileText size={11} /> EVIDENCIA 01 · DOCUMENTOS
                          </span>
                        </div>

                        <div className="mw-combo-sub">
                          <img
                            src="/assets/images/masod/videoconferencia.jpg"
                            alt="Videoconferencia nativa integrada en sala"
                          />
                          <span className="mw-combo-cap accent">
                            <Video size={11} /> EVIDENCIA 02 · TEAMS / ZOOM / MEET
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* STATE 04: BLINDAJE Y VISTA PORTABLE */}
                {activeChapter === 3 && (
                  <div className="mw-panel" key="panel-3">
                    <div className="mw-panel-eyebrow">MONITOREO SEGURO · COPIAS CON MARCA DE AGUA</div>

                    <div className="mw-security-stage">
                      <img
                        src="/assets/images/masod/indicadores-grabacion.jpg"
                        alt="Monitoreo en vivo con huella digital activa"
                      />
                      <div className="mw-security-scrim" />
                      <div className="mw-seal-overlay">
                        <span className="mw-seal-org">TRIBUNAL SUPERIOR · ARCHIVO CERTIFICADO</span>
                        <span className="mw-seal-user">PARTICIPANTE: LIC. A. CASTRO · ID #9482-MX</span>
                      </div>
                      <div className="mw-security-badge">
                        <ShieldCheck size={14} /> Huella Digital Activa
                      </div>
                    </div>

                    <div className="mw-portable-bar">
                      <div className="mw-portable-info">
                        <MonitorPlay size={16} className="mw-portable-icon" />
                        <div>
                          <strong>Vista Portable Autocontenida</strong>
                          <span>Reproducción en cualquier equipo sin acceso a red institucional</span>
                        </div>
                      </div>
                      <span className="mw-portable-pill">
                        <Download size={13} /> HTML5 OFFLINE
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 3. OPEN WEB & HARDWARE-AGNOSTIC MANIFESTO ─── */}
      <section className="masod-architecture">
        <div className="container">
          <div className="masod-arch-head">
            <span className="section-label">Arquitectura 100% Web</span>
            <h2 className="masod-arch-title">
              Cero instalaciones en equipos.
              <br />
              Compatible con el hardware que ya tienes.
            </h2>
          </div>

          <div className="masod-arch-grid">
            <div className="masod-arch-col">
              <h3>Multiplataforma Real</h3>
              <p>
                Funciona desde cualquier navegador en Windows, macOS, Linux, iOS o Android.
              </p>
            </div>
            <div className="masod-arch-col">
              <h3>Actualización Central</h3>
              <p>
                Se actualiza una sola vez en el servidor; todos operan siempre la última versión.
              </p>
            </div>
            <div className="masod-arch-col">
              <h3>Hardware Agnóstico</h3>
              <p>
                Reutiliza cámaras, microfonía y red existentes para reducir costos de inversión.
              </p>
            </div>
            <div className="masod-arch-col">
              <h3>Respaldo Automático</h3>
              <p>
                Almacenamiento escalable con copias redundantes sin intervención manual.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 4. STICKY SCROLL #2: STACKED FULL-BLEED COURTROOM DECK ─── */}
      <section className="masod-sticky-deck">
        <div className="container">
          <div className="masod-deck-intro">
            <span className="section-label">En Sala Real</span>
            <h2 className="masod-deck-headline">
              La tecnología desaparece.
              <br />
              <span className="accent">La solemnidad permanece.</span>
            </h2>
          </div>

          <div className="masod-deck-stack">
            {DECK_CARDS.map((card, i) => (
              <figure
                key={card.index}
                className="masod-deck-card"
                style={{ '--card-index': i }}
              >
                <img src={card.image} alt={card.alt} loading="lazy" />
                <div className="masod-deck-scrim" />
                <figcaption className="masod-deck-caption">
                  <span className="masod-deck-idx">{card.label}</span>
                  <h3>{card.title}</h3>
                  <p>{card.desc}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 5. INSTITUTIONAL FOOTPRINT — TYPOGRAPHIC LEDGER ─── */}
      <section className="masod-footprint">
        <div className="container">
          <div className="masod-footprint-head">
            <span className="section-label">Trayectoria Comprobada</span>
            <h2 className="masod-footprint-title">
              En operación a nivel estatal y federal.
            </h2>
            <p className="masod-footprint-copy">
              Punta de lanza desde el inicio del Sistema Penal Acusatorio en CDMX hasta MASOD 3.0 en tribunales de todo el país.
            </p>
          </div>

          <div className="masod-jurisdictions">
            <span>Consejo de la Judicatura Federal (CJF)</span>
            <span>Ciudad de México</span>
            <span>Veracruz</span>
            <span>Puebla</span>
            <span>Chiapas</span>
            <span>Hidalgo</span>
            <span>Centros Educativos</span>
          </div>

          <div className="masod-commitments">
            <div className="masod-commitment">
              <span className="mc-num">01</span>
              <span>Implementación integral</span>
            </div>
            <div className="masod-commitment">
              <span className="mc-num">02</span>
              <span>Capacitación especializada</span>
            </div>
            <div className="masod-commitment">
              <span className="mc-num">03</span>
              <span>Mantenimiento preventivo y correctivo</span>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 6. MINIMALIST CLOSING CTA ─── */}
      <section className="masod-cta">
        <div className="masod-cta-glow" aria-hidden="true" />
        <div className="container masod-cta-inner">
          <img src="/logos/masod.png" alt="MASOD®" className="masod-cta-logo" />
          <h2 className="masod-cta-title">
            Pon a prueba <span className="accent-gradient">MASOD® 3.0</span> en tu tribunal.
          </h2>
          <p className="masod-cta-desc">
            Solicita una demostración en vivo o agenda una prueba piloto con nuestro equipo de ingeniería.
          </p>
          <div className="masod-cta-actions">
            <Link to="/contacto?origen=masod" className="btn btn-primary">
              Solicitar Demo en Vivo <ArrowRight size={16} />
            </Link>
            <a
              href={WHATSAPP_MASOD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
            >
              Hablar con un Especialista
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
