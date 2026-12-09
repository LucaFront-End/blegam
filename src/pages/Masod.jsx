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
import { useLanding } from '../context/LandingContext';
import DynamicLandingFaq from '../components/DynamicLandingFaq/DynamicLandingFaq';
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

const ARCH_PILLARS = [
  {
    id: 'multi',
    index: '01 · 5 SISTEMAS',
    title: 'Multiplataforma Real',
    desc: 'Funciona desde cualquier navegador en Windows, macOS, Linux, iOS o Android.',
  },
  {
    id: 'central',
    index: '02 · 1 DEPLOY → ∞ SALAS',
    title: 'Actualización Central',
    desc: 'Se actualiza una sola vez en el servidor; todos operan siempre la última versión.',
  },
  {
    id: 'agnostic',
    index: '03 · MULTI-MARCA',
    title: 'Hardware Agnóstico',
    desc: 'Reutiliza cámaras, microfonía y red existentes para reducir costos de inversión.',
  },
  {
    id: 'backup',
    index: '04 · ESPEJO 24/7',
    title: 'Respaldo Automático',
    desc: 'Almacenamiento escalable con copias redundantes sin intervención manual.',
  },
];

const TOPO_CLIENTS = [
  { id: 'win', label: 'Windows', y: 45 },
  { id: 'mac', label: 'macOS', y: 100 },
  { id: 'linux', label: 'Linux', y: 155 },
  { id: 'ios', label: 'iPadOS · iOS', y: 210 },
  { id: 'android', label: 'Android', y: 265 },
];

const TOPO_HARDWARE = [
  { id: 'cams', label: 'Cámaras IP / PTZ', y: 55, kind: 'hardware' },
  { id: 'dsp', label: 'Audio DSP & Microfonía', y: 122, kind: 'hardware' },
  { id: 'touch', label: 'Control Táctil & Video', y: 188, kind: 'hardware' },
  { id: 'nas', label: 'Cluster NAS · Respaldo', y: 255, kind: 'backup' },
];

const COMPAT_LOGOS = [
  { name: 'Shure', src: '/logos/shure.png' },
  { name: 'Bosch', src: '/logos/bosch.png' },
  { name: 'Sony', src: '/logos/sony.png' },
  { name: 'Crestron', src: '/logos/crestron.png' },
  { name: 'Extron', src: '/logos/extron.png' },
  { name: 'Cisco', src: '/logos/cisco.png' },
  { name: 'Synology', src: '/logos/synology.png' },
];

const MEXICO_OUTLINE_PATH =
  'M 46 34 L 76 32 L 86 34 L 154 56 L 179 56 L 202 47 L 231 47 L 268 88 L 291 99 L 321 84 L 336 104 L 354 126 L 377 152 L 396 156 L 385 187 L 384 224 L 392 246 L 413 279 L 443 299 L 475 294 L 511 268 L 513 244 L 553 235 L 576 242 L 564 261 L 550 292 L 536 305 L 503 305 L 513 336 L 482 351 L 482 366 L 452 338 L 429 334 L 406 344 L 370 333 L 347 323 L 307 303 L 280 288 L 270 281 L 245 257 L 254 252 L 249 230 L 233 206 L 207 180 L 186 161 L 154 119 L 125 93 L 107 56 L 86 47 L 86 62 L 109 99 L 147 154 L 165 189 L 172 211 L 133 176 L 95 121 L 81 117 L 67 71 L 55 45 Z';

const MAP_PINS = {
  cdmx: { x: 360, y: 275, label: 'CDMX' },
  hidalgo: { x: 368, y: 254, label: 'Hidalgo' },
  puebla: { x: 380, y: 286, label: 'Puebla' },
  veracruz: { x: 413, y: 278, label: 'Veracruz' },
  chiapas: { x: 465, y: 324, label: 'Chiapas' },
  tij: { x: 68, y: 42, label: 'Noroeste' },
  cuu: { x: 238, y: 105, label: 'Norte' },
  mty: { x: 340, y: 160, label: 'Noreste' },
  gdl: { x: 286, y: 252, label: 'Occidente' },
  mid: { x: 527, y: 246, label: 'Sureste' },
};

const JURISDICTIONS = [
  {
    id: 'cjf',
    code: 'FED',
    name: 'Consejo de la Judicatura Federal (CJF)',
    tag: 'ALCANCE FEDERAL · RED NACIONAL',
    coordsLabel: 'COBERTURA MULTICIRCUITO · MÉXICO',
    detail: 'Operación a escala federal con soporte multimateria y trazabilidad institucional.',
    pinIds: ['cdmx', 'puebla', 'veracruz', 'chiapas', 'hidalgo', 'mty', 'gdl', 'mid', 'tij', 'cuu'],
  },
  {
    id: 'cdmx',
    code: 'CDMX',
    name: 'Ciudad de México',
    tag: 'PIONEROS · REFORMA PENAL',
    coordsLabel: '19.43° N · 99.13° O',
    detail: 'Punta de lanza en la implementación inicial del Sistema Penal Acusatorio y Oral.',
    pinIds: ['cdmx'],
  },
  {
    id: 'veracruz',
    code: 'VER',
    name: 'Veracruz',
    tag: 'MASOD® 3.0 EN OPERACIÓN',
    coordsLabel: '19.17° N · 96.13° O',
    detail: 'Salas orales digitales activas con gestión centralizada y grabación continua.',
    pinIds: ['veracruz'],
  },
  {
    id: 'puebla',
    code: 'PUE',
    name: 'Puebla',
    tag: 'PODER JUDICIAL ESTATAL',
    coordsLabel: '19.04° N · 98.20° O',
    detail: 'Despliegue integral en múltiples sedes judiciales y mantenimiento continuo.',
    pinIds: ['puebla'],
  },
  {
    id: 'chiapas',
    code: 'CHIS',
    name: 'Chiapas',
    tag: 'RED JUDICIAL ESTATAL',
    coordsLabel: '16.75° N · 93.12° O',
    detail: 'Operación confiable con vistas portables offline para cualquier condición de red.',
    pinIds: ['chiapas'],
  },
  {
    id: 'hidalgo',
    code: 'HGO',
    name: 'Hidalgo',
    tag: 'SALAS ORALES & SOPORTE',
    coordsLabel: '20.10° N · 98.76° O',
    detail: 'Integración de audio, video y software con pólizas preventivas y correctivas.',
    pinIds: ['hidalgo'],
  },
  {
    id: 'educativos',
    code: 'EDU',
    name: 'Centros Educativos y de Capacitación',
    tag: 'AULAS DE LITIGACIÓN ORAL',
    coordsLabel: 'UNIVERSIDADES · INSTITUTOS JUDICIALES',
    detail: 'Salas de simulación para formación práctica de jueces, fiscales y litigantes.',
    pinIds: ['cdmx', 'puebla', 'gdl', 'mty'],
  },
];

const SERVICE_LIFECYCLE = [
  {
    num: '01',
    title: 'Implementación Integral',
    desc: 'Despliegue llave en mano, configuración de sala, pruebas y demos en sitio.',
  },
  {
    num: '02',
    title: 'Capacitación Especializada',
    desc: 'Transferencia operativa directa para jueces, secretarios y personal técnico.',
  },
  {
    num: '03',
    title: 'Póliza Preventiva y Correctiva',
    desc: 'Mantenimiento continuo para garantizar disponibilidad total de la sala.',
  },
];

const WHATSAPP_MASOD_URL = `https://api.whatsapp.com/send?phone=525541692770&text=${encodeURIComponent(
  'Hola, quisiera solicitar una demo del software MASOD® 3.0 para Salas de Juicios Orales.'
)}`;

export default function Masod({ landing: propLanding }) {
  const contextLanding = useLanding();
  const landing = propLanding || contextLanding;
  const [activeChapter, setActiveChapter] = useState(0);
  const [selectedMatter, setSelectedMatter] = useState(MATTERS[0].id);
  const [heroProgress, setHeroProgress] = useState(0);
  const [isRecording, setIsRecording] = useState(true);
  const [activeArch, setActiveArch] = useState(0);
  const [archPaused, setArchPaused] = useState(false);
  const [activeJurisdiction, setActiveJurisdiction] = useState(JURISDICTIONS[0].id);

  const heroStageRef = useRef(null);
  const opsStepsRef = useRef(null);
  const chapterRefs = useRef([]);

  // Auto-cycle architecture topology pillars unless hovered/paused
  useEffect(() => {
    if (archPaused) return undefined;
    const timer = window.setInterval(() => {
      setActiveArch((prev) => (prev + 1) % ARCH_PILLARS.length);
    }, 4200);
    return () => window.clearInterval(timer);
  }, [archPaused]);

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

  // Sticky Scroll #1: deterministic rAF scroll + resize tracking (desktop & overlapping mobile)
  useEffect(() => {
    let rafId = null;

    const updateChapter = () => {
      rafId = null;
      const items = chapterRefs.current;
      if (!items.length) return;

      if (window.innerWidth <= 1024) {
        const navH = window.innerWidth <= 768 ? 64 : 72;
        const baseStickyTop = navH + 278;
        let nextIdx = 0;
        items.forEach((el, idx) => {
          if (!el) return;
          const rect = el.getBoundingClientRect();
          const stickyCeiling = baseStickyTop + idx * 8;
          if (rect.top <= stickyCeiling + 44) {
            nextIdx = idx;
          }
        });
        setActiveChapter((prev) => (prev === nextIdx ? prev : nextIdx));
      } else {
        const targetY = window.innerHeight * 0.48;
        let bestIdx = 0;
        let bestDist = Infinity;
        items.forEach((el, idx) => {
          if (!el) return;
          const rect = el.getBoundingClientRect();
          const center = (rect.top + rect.bottom) / 2;
          const dist = Math.abs(center - targetY);
          if (dist < bestDist) {
            bestDist = dist;
            bestIdx = idx;
          }
        });
        setActiveChapter((prev) => (prev === bestIdx ? prev : bestIdx));
      }
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateChapter);
      }
    };

    rafId = window.requestAnimationFrame(updateChapter);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const scrollToChapter = (idx) => {
    setActiveChapter(idx);
    if (window.innerWidth <= 1024) {
      const stepsEl = opsStepsRef.current;
      const el = chapterRefs.current[idx];
      if (!stepsEl || !el) return;
      const navH = window.innerWidth <= 768 ? 64 : 72;
      const stickyCeiling = navH + 278 + idx * 8;
      const rect = el.getBoundingClientRect();
      if (rect.top > stickyCeiling + 4) {
        window.scrollTo({
          top: window.scrollY + (rect.top - stickyCeiling),
          behavior: 'smooth',
        });
      } else {
        const stepsTop = stepsEl.getBoundingClientRect().top + window.scrollY;
        const cardStride = (el.offsetHeight || 150) + 150;
        window.scrollTo({
          top: Math.max(0, stepsTop - stickyCeiling + idx * cardStride),
          behavior: 'smooth',
        });
      }
      return;
    }
    const el = chapterRefs.current[idx];
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const currentMatter = MATTERS.find((m) => m.id === selectedMatter) || MATTERS[0];
  const rotateX = (1 - heroProgress) * 10;
  const stageScale = 0.94 + heroProgress * 0.06;

  const zona = landing?.zonaClean || landing?.ciudad || landing?.estado || '';
  const frase = landing?.fraseClean || 'Software para salas de juicios orales';
  const ctaWhatsappUrl = landing ? landing.whatsappUrl : WHATSAPP_MASOD_URL;

  let displayEyebrow = 'MASOD® 3.0 · REGISTRO IMPI · DESDE 2010';
  let displayTitle = (
    <>
      El sistema operativo del
      <br />
      <span className="accent-gradient">juicio oral en México.</span>
    </>
  );
  let displaySubtitle =
    'Plataforma 100% web que graba, sincroniza y resguarda cada audiencia en tiempo real. Sin instalar nada. En cualquier sala.';

  if (landing) {
    const stateSuffix =
      landing.estado && landing.estado.toLowerCase() !== zona.toLowerCase()
        ? `, ${landing.estado.toUpperCase()}`
        : '';
    displayEyebrow = `COBERTURA: ${zona.toUpperCase()}${stateSuffix} · MASOD® 3.0`;
    const rawHeadline = landing.titulo || `${frase} en ${zona}`;
    const parts = rawHeadline.split(/\s+en\s+/i);
    if (parts.length > 1) {
      displayTitle = (
        <>
          {parts[0]}{' '}
          <span className="accent-gradient">en {parts.slice(1).join(' en ')}</span>
        </>
      );
    } else {
      displayTitle = rawHeadline;
    }
    displaySubtitle = landing.excerpt || landing.seoDescription || displaySubtitle;
  }

  const masodFaqs = landing
    ? [
        {
          question: `¿Qué soluciones ofrece BLEGAM relacionadas con ${frase} en ${zona}?`,
          answer: `En BLEGAM Corp ofrecemos soluciones tecnológicas especializadas en ${frase} en ${zona} mediante MASOD®, nuestro Módulo de Administración de Salas Orales Digitales. Nuestra plataforma integra herramientas de grabación de audiencias, monitoreo en tiempo real, videoconferencias y presentación de evidencias digitales, adaptándose a las necesidades de cada institución.`,
        },
        {
          question: `¿Qué beneficios ofrece MASOD® para proyectos relacionados con ${frase} en ${zona}?`,
          answer: `Nuestra solución MASOD® permite optimizar la administración de salas judiciales, centralizar la información, gestionar grabaciones digitales y aprovechar la infraestructura tecnológica existente. Con BLEGAM Corp, los proyectos relacionados con ${frase} en ${zona} pueden beneficiarse de una plataforma web, escalable y compatible con diferentes tecnologías.`,
        },
        {
          question: `¿BLEGAM ofrece implementación, capacitación y soporte técnico para proyectos relacionados con ${frase} en ${zona}?`,
          answer: `Sí, en BLEGAM Corp ofrecemos servicios de implementación, integración tecnológica, capacitación y mantenimiento preventivo y correctivo de MASOD®. Brindamos atención especializada para proyectos relacionados con ${frase} en ${zona}, considerando los requerimientos técnicos y operativos de cada institución.`,
        },
        {
          question: `¿Las soluciones de BLEGAM relacionadas con ${frase} en ${zona} se adaptan a diferentes tipos de salas judiciales?`,
          answer: `Sí, MASOD® es una plataforma multimateria diseñada para salas de juicios orales penales, laborales, civiles, mercantiles y familiares, así como para universidades y centros de capacitación. Nuestras soluciones relacionadas con ${frase} en ${zona} permiten aprovechar la infraestructura existente e integrar diferentes equipos de audio, video y telecomunicaciones.`,
        },
        {
          question: `¿Cómo solicitar una cotización relacionada con ${frase} en ${zona}?`,
          answer: `Para solicitar una cotización relacionada con ${frase} en ${zona}, puedes contactar directamente al equipo de especialistas de BLEGAM Corp. Analizaremos las necesidades de tu institución, la infraestructura disponible y los requerimientos tecnológicos de tu proyecto para ofrecerte una propuesta personalizada. También puedes solicitar una demostración de nuestro software MASOD® 3.0.`,
        },
      ]
    : [];

  return (
    <main className="page-masod">
      {!landing && (
        <Helmet>
          <title>MASOD® 3.0 | Software para Salas de Juicios Orales | Blegam Corp</title>
          <meta
            name="description"
            content="MASOD® 3.0 es la plataforma 100% web desarrollada por Blegam Corp para gestión, grabación multicámara, indexación y resguardo de Salas de Juicios Orales en México."
          />
        </Helmet>
      )}

      {/* ─── 1. SCULPTURAL HERO + SCROLL-LINKED PERSPECTIVE STAGE ─── */}
      <section className="masod-hero">
        <div className="masod-hero-glow" aria-hidden="true" />
        <div className="masod-hero-grid" aria-hidden="true" />

        <div className="container masod-hero-inner">
          <div className="masod-eyebrow">
            <span className="masod-pulse-dot" />
            <span>{displayEyebrow}</span>
          </div>

          <h1 className="masod-hero-title">{displayTitle}</h1>

          <p className="masod-hero-subtitle">{displaySubtitle}</p>

          <div className="masod-hero-actions">
            <a
              href={ctaWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              Solicitar Demo en Vivo <ArrowRight size={16} />
            </a>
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
          <div className="masod-ops-steps" ref={opsStepsRef}>
            {OPS_CHAPTERS.map((chap, idx) => {
              const isActive = activeChapter === idx;
              return (
                <article
                  key={chap.step}
                  data-chapter-idx={idx}
                  ref={(el) => {
                    chapterRefs.current[idx] = el;
                  }}
                  style={{ '--chap-idx': idx, zIndex: 10 + idx }}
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

      {/* ─── 3. OPEN WEB & HARDWARE-AGNOSTIC TOPOLOGY SHOWCASE ─── */}
      <section className="masod-architecture">
        <div className="container">
          <div className="masod-arch-head">
            <div>
              <span className="section-label">Arquitectura 100% Web</span>
              <h2 className="masod-arch-title">
                Cero instalaciones en equipos.
                <br />
                <span className="accent">Compatible con el hardware que ya tienes.</span>
              </h2>
            </div>
            <div className="masod-arch-status">
              <span className="masod-arch-status-k">HTML5 OPEN STANDARD</span>
              <span className="masod-arch-status-v">1 SERVIDOR → ∞ SALAS</span>
            </div>
          </div>

          {/* Interactive SVG Signal Topology */}
          <div className="masod-topo-wrap">
            <svg
              className="masod-topo-svg"
              viewBox="0 0 1080 310"
              role="img"
              aria-label="Topología web de MASOD 3.0 conectando dispositivos multiplataforma con el hardware de sala y respaldo NAS"
            >
              {/* Left client curves */}
              {TOPO_CLIENTS.map((client) => {
                const isLit = activeArch === 0 || activeArch === 1;
                const d = `M 210 ${client.y} C 340 ${client.y}, 370 155, 465 155`;
                return (
                  <g key={client.id}>
                    <path
                      d={d}
                      className={`topo-line ${isLit ? 'is-lit' : ''}`}
                    />
                    {isLit && (
                      <path
                        d={d}
                        className={`topo-pulse ${activeArch === 1 ? 'reverse' : ''}`}
                      />
                    )}
                    <g className={`topo-node ${isLit ? 'is-lit' : ''}`}>
                      <rect x="30" y={client.y - 17} width="180" height="34" rx="17" />
                      <circle cx="50" cy={client.y} r="3.5" className="topo-dot" />
                      <text x="64" y={client.y + 4}>{client.label}</text>
                    </g>
                  </g>
                );
              })}

              {/* Right hardware & storage curves */}
              {TOPO_HARDWARE.map((hw) => {
                const isLit =
                  (hw.kind === 'hardware' && activeArch === 2) ||
                  (hw.kind === 'backup' && activeArch === 3) ||
                  activeArch === 1;
                const isDualBackup = hw.kind === 'backup' && activeArch === 3;
                const d = `M 615 155 C 710 155, 740 ${hw.y}, 850 ${hw.y}`;
                return (
                  <g key={hw.id}>
                    <path
                      d={d}
                      className={`topo-line ${isLit ? 'is-lit' : ''} ${isDualBackup ? 'is-backup' : ''}`}
                    />
                    {isLit && (
                      <path
                        d={d}
                        className={`topo-pulse ${isDualBackup ? 'is-backup' : ''}`}
                      />
                    )}
                    <g className={`topo-node ${isLit ? 'is-lit' : ''} ${isDualBackup ? 'is-backup' : ''}`}>
                      <rect x="850" y={hw.y - 17} width="204" height="34" rx="17" />
                      <circle cx="870" cy={hw.y} r="3.5" className="topo-dot" />
                      <text x="884" y={hw.y + 4}>{hw.label}</text>
                    </g>
                  </g>
                );
              })}

              {/* Center Server Core Radar + Hub */}
              <g className={`topo-hub ${activeArch === 1 ? 'is-deploying' : ''}`}>
                <circle cx="540" cy="155" r="98" className="topo-radar radar-3" />
                <circle cx="540" cy="155" r="78" className="topo-radar radar-2" />
                <circle cx="540" cy="155" r="58" className="topo-radar radar-1" />
                <circle cx="540" cy="155" r="52" className="topo-hub-core" />
                <text x="540" y="151" textAnchor="middle" className="topo-hub-title">
                  MASOD® 3.0
                </text>
                <text x="540" y="168" textAnchor="middle" className="topo-hub-sub">
                  WEB SERVER CORE
                </text>
              </g>
            </svg>
          </div>

          {/* Interactive 4-Pillar Hairline Selector */}
          <div className="masod-arch-grid">
            {ARCH_PILLARS.map((pillar, idx) => {
              const isActive = activeArch === idx;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  className={`masod-arch-col ${isActive ? 'is-active' : ''}`}
                  onMouseEnter={() => {
                    setActiveArch(idx);
                    setArchPaused(true);
                  }}
                  onMouseLeave={() => setArchPaused(false)}
                  onFocus={() => {
                    setActiveArch(idx);
                    setArchPaused(true);
                  }}
                  onBlur={() => setArchPaused(false)}
                  onClick={() => setActiveArch(idx)}
                >
                  <span className="masod-arch-track">
                    <span
                      key={isActive ? `fill-${idx}-${archPaused ? 'p' : 'a'}` : `idle-${idx}`}
                      className={`masod-arch-fill ${isActive ? 'is-active' : ''} ${archPaused ? 'is-paused' : ''}`}
                    />
                  </span>
                  <span className="masod-arch-idx">{pillar.index}</span>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.desc}</p>
                </button>
              );
            })}
          </div>

          {/* Frameless Hardware Compatibility Ribbon */}
          <div className="masod-hw-ribbon">
            <span className="masod-hw-label">
              INFRAESTRUCTURA COMPATIBLE SIN ATADURAS DE MARCA
            </span>
            <div className="masod-hw-marquee">
              <div className="masod-hw-track">
                {[...COMPAT_LOGOS, ...COMPAT_LOGOS].map((logo, i) => (
                  <div className="masod-hw-logo" key={`${logo.name}-${i}`}>
                    <img src={logo.src} alt={logo.name} loading="lazy" />
                  </div>
                ))}
              </div>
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

      {/* ─── 5. INSTITUTIONAL FOOTPRINT — INTERACTIVE JUDICIAL ATLAS ─── */}
      <section className="masod-footprint">
        <div className="container">
          {(() => {
            const activeJur =
              JURISDICTIONS.find((j) => j.id === activeJurisdiction) || JURISDICTIONS[0];
            const origin = MAP_PINS.cdmx;

            return (
              <>
                <div className="masod-atlas-grid">
                  {/* Left: Editorial Header + Interactive Hairline Ledger */}
                  <div className="masod-atlas-left">
                    <div className="masod-footprint-head">
                      <span className="section-label">Trayectoria Comprobada</span>
                      <h2 className="masod-footprint-title">
                        En operación a nivel
                        <br />
                        <span className="accent">estatal y federal.</span>
                      </h2>
                      <p className="masod-footprint-copy">
                        Punta de lanza desde el inicio del Sistema Penal Acusatorio en CDMX hasta MASOD 3.0 en tribunales de todo el país.
                      </p>
                    </div>

                    <div className="masod-ledger-list" role="listbox" aria-label="Jurisdicciones en operación">
                      {JURISDICTIONS.map((jur) => {
                        const isActive = activeJur.id === jur.id;
                        return (
                          <button
                            key={jur.id}
                            type="button"
                            role="option"
                            aria-selected={isActive}
                            className={`masod-ledger-row ${isActive ? 'is-active' : ''}`}
                            onMouseEnter={() => setActiveJurisdiction(jur.id)}
                            onFocus={() => setActiveJurisdiction(jur.id)}
                            onClick={() => setActiveJurisdiction(jur.id)}
                          >
                            <span className="ml-left">
                              <span className="ml-dot" aria-hidden="true" />
                              <span className="ml-code">{jur.code}</span>
                              <span className="ml-name">{jur.name}</span>
                            </span>
                            <span className="ml-tag">{jur.tag}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Right: Frameless Dot-Matrix Mexico Constellation */}
                  <div className="masod-atlas-right">
                    <svg
                      className="masod-mexico-svg"
                      viewBox="0 0 620 400"
                      role="img"
                      aria-label={`Mapa de presencia judicial MASOD 3.0: ${activeJur.name}`}
                    >
                      <defs>
                        <pattern
                          id="masod-mx-dots"
                          width="8"
                          height="8"
                          patternUnits="userSpaceOnUse"
                        >
                          <circle cx="2" cy="2" r="1.25" fill="rgba(17, 24, 39, 0.16)" />
                        </pattern>
                        <clipPath id="masod-mx-clip">
                          <path d={MEXICO_OUTLINE_PATH} />
                        </clipPath>
                      </defs>

                      {/* Subtle geographic coordinate crosshairs */}
                      <line x1="20" y1="275" x2="600" y2="275" className="mx-grid-line" />
                      <line x1="360" y1="20" x2="360" y2="380" className="mx-grid-line" />

                      {/* Dotted Mexico Silhouette */}
                      <path
                        d={MEXICO_OUTLINE_PATH}
                        fill="url(#masod-mx-dots)"
                        stroke="rgba(17, 24, 39, 0.22)"
                        strokeWidth="1.2"
                        strokeLinejoin="round"
                      />

                      {/* Curved fiber arcs from CDMX hub to active pins */}
                      {activeJur.pinIds
                        .filter((pid) => pid !== 'cdmx')
                        .map((pid) => {
                          const target = MAP_PINS[pid];
                          if (!target) return null;
                          const mx = (origin.x + target.x) / 2;
                          const my = Math.min(origin.y, target.y) - 34;
                          const arcD = `M ${origin.x} ${origin.y} Q ${mx} ${my} ${target.x} ${target.y}`;
                          return (
                            <g key={`arc-${pid}`}>
                              <path d={arcD} className="mx-arc-base" />
                              <path d={arcD} className="mx-arc-flow" />
                            </g>
                          );
                        })}

                      {/* Map Pin Nodes */}
                      {Object.entries(MAP_PINS).map(([pid, pin]) => {
                        const isActive = activeJur.pinIds.includes(pid);
                        const isPrimary = activeJur.pinIds.length === 1 && isActive;
                        return (
                          <g key={pid} className={`mx-pin ${isActive ? 'is-active' : ''}`}>
                            {isActive && (
                              <circle
                                cx={pin.x}
                                cy={pin.y}
                                r={isPrimary ? 18 : 13}
                                className="mx-pin-halo"
                              />
                            )}
                            <circle
                              cx={pin.x}
                              cy={pin.y}
                              r={isActive ? 5.2 : 3}
                              className="mx-pin-core"
                            />
                            {isActive && (
                              <text
                                x={pin.x + 10}
                                y={pin.y - 8}
                                className="mx-pin-label"
                              >
                                {pin.label}
                              </text>
                            )}
                          </g>
                        );
                      })}
                    </svg>

                    {/* Telemetry strip directly below SVG */}
                    <div className="masod-atlas-telemetry" key={activeJur.id}>
                      <span className="mat-coords">{activeJur.coordsLabel}</span>
                      <p className="mat-detail">{activeJur.detail}</p>
                    </div>
                  </div>
                </div>

                {/* Upgraded 3-Column Architectural Service Lifecycle Strip */}
                <div className="masod-commitments-grid">
                  {SERVICE_LIFECYCLE.map((item) => (
                    <div key={item.num} className="masod-commitment-col">
                      <span className="mc-num">{item.num}</span>
                      <h3>{item.title}</h3>
                      <p>{item.desc}</p>
                    </div>
                  ))}
                </div>
              </>
            );
          })()}
        </div>
      </section>

      {/* ─── DYNAMIC FAQ ACCORDION (when rendered on /ciudades/:slug) ─── */}
      {landing && (
        <DynamicLandingFaq
          frase={frase}
          zona={zona}
          parrafoSeo={landing.parrafoSeo}
          items={masodFaqs}
        />
      )}

      {/* ─── 6. MINIMALIST CLOSING CTA ─── */}
      <section className="masod-cta">
        <div className="masod-cta-glow" aria-hidden="true" />
        <div className="container masod-cta-inner">
          <div className="masod-cta-logo-wrap">
            <img src="/logos/masod.png" alt="MASOD®" className="masod-cta-logo" />
          </div>
          <h2 className="masod-cta-title">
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
                Pon a prueba <span className="accent-gradient">MASOD® 3.0</span> en tu tribunal.
              </>
            )}
          </h2>
          <p className="masod-cta-desc">
            {landing
              ? `En BLEGAM Corp somos especialistas en soluciones tecnológicas para la justicia digital. Si buscas información sobre ${frase} en ${zona}, conoce MASOD® 3.0 y solicita una propuesta personalizada para las necesidades de tu institución.`
              : 'Solicita una demostración en vivo o agenda una prueba piloto con nuestro equipo de ingeniería.'}
          </p>
          <div className="masod-cta-actions">
            <a
              href={ctaWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              Solicitar Demo en Vivo <ArrowRight size={16} />
            </a>
            {landing ? (
              <a
                href={ctaWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                Solicitar Propuesta por WhatsApp
              </a>
            ) : (
              <Link to="/salas-de-oralidad" className="btn btn-outline">
                Ver Salas de Oralidad
              </Link>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
