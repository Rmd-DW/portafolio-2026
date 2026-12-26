'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import {
  motion,
  AnimatePresence,
  MotionConfig,
  useScroll,
  useSpring,
  useMotionValue,
  useTransform,
  useInView,
  animate,
} from 'framer-motion';
import { PROJECTS_DATA, FILTROS } from './proyecto/data';
import {
  Palette,
  Code2,
  Fingerprint,
  Workflow,
  Layers,
  Send,
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Github,
  Instagram,
  Download,
  ArrowRight,
  ArrowUpRight,
  ArrowDown,
  Check,
  Copy,
  Menu,
  X,
  GraduationCap,
} from 'lucide-react';
import Rasty from '@/components/ui/Rasty';

/* ============================================================
   DATOS
   ============================================================ */

const EASE = [0.16, 1, 0.3, 1];

const NAV = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'proyectos', label: 'Proyectos' },
  { id: 'acerca', label: 'Sobre mí' },
  { id: 'servicios', label: 'Servicios' },
];

const ROTA = ['apps móviles', 'sitios web', 'plataformas de datos', 'identidades visuales'];

const CIFRAS = [
  { n: 5, pre: '', suf: '', label: 'productos digitales entregados entre 2025 y 2026' },
  { n: 4, pre: '+', suf: ' años', label: 'formando diseñadores UX/UI' },
  { n: 3, pre: '', suf: '', label: 'secciones a cargo en INACAP, en dos carreras' },
];

const SKILLS_DATA = [
  {
    category: 'Diseño',
    icon: Palette,
    items: ['Figma', 'Maze', 'Illustrator', 'Photoshop', 'After Effects', 'Procreate', 'Excalidraw'],
  },
  {
    category: 'Desarrollo',
    icon: Code2,
    items: ['HTML', 'CSS', 'JavaScript', 'React', 'React Native', 'Tailwind CSS', 'Bootstrap'],
  },
  {
    category: 'Metodologías',
    icon: Layers,
    items: ['Design Thinking', 'Lean UX', 'Design Sprint', 'Scrum'],
  },
];

const EXPERIENCIA = [
  { lugar: 'INACAP', rol: 'Docente de Diseño Digital (UX/UI)', periodo: '2026 – hoy' },
  { lugar: 'Talento Digital para Chile', rol: 'Facilitador de Diseño UX/UI', periodo: '2025 – 2026' },
  { lugar: 'Universidad del Desarrollo', rol: 'Coach instructor, Bootcamp UX/UI', periodo: '2022 – 2025' },
  { lugar: 'MindHub LA', rol: 'Tutor ayudante y Product Owner', periodo: '2025' },
  { lugar: 'Adalid Formación y Empleo', rol: 'Facilitador y coach instruccional', periodo: '2022 – 2023' },
];

const SERVICES_DATA = [
  {
    id: 'ux-ui',
    title: 'Diseño UX/UI',
    icon: Palette,
    description: 'Investigación, arquitectura, prototipos y pruebas con usuarios.',
    features: ['Investigación de usuarios', 'Prototipos interactivos', 'Sistemas de diseño'],
  },
  {
    id: 'frontend',
    title: 'Desarrollo front-end',
    icon: Code2,
    description: 'Interfaces web y móviles responsivas, accesibles y bien construidas.',
    features: ['React y React Native', 'Responsive y mobile-first', 'Accesibilidad WCAG'],
  },
  {
    id: 'branding',
    title: 'Branding digital',
    icon: Fingerprint,
    description: 'Identidades visuales coherentes, listas para pantallas.',
    features: ['Logos e identidad', 'Guías de estilo', 'Aplicaciones digitales'],
  },
  {
    id: 'automatizacion',
    title: 'Automatización e IA',
    icon: Workflow,
    description: 'Procesos automatizados e IA integrada a tu trabajo diario.',
    features: ['Automatización de procesos', 'Integración de IA', 'Conexión entre herramientas'],
  },
  {
    id: 'consultoria',
    title: 'Mentoría y clases',
    icon: GraduationCap,
    description: 'Formación en diseño UX/UI para personas y equipos.',
    features: ['Asesoría UX/UI', 'Revisión de portafolios', 'Clases personalizadas'],
  },
];

const TELEFONO = { texto: '+56 9 3966 2430', href: 'tel:+56939662430' };
const EMAIL = 'r.munizaga.d@gmail.com';

const SOCIAL_LINKS = [
  { name: 'LinkedIn', icon: Linkedin, url: 'https://www.linkedin.com/in/roberto-munizaga/' },
  { name: 'GitHub', icon: Github, url: 'https://github.com/Rmd-DW' },
  { name: 'Instagram', icon: Instagram, url: 'https://www.instagram.com/rob_uxd/' },
];

/* ============================================================
   FUTURISTIC SPACE BACKGROUND COMPONENT
   Subtle constellation particles, interactive cyber filaments,
   and slow-drifting deep space nebula orbs.
   ============================================================ */

function FuturisticSpaceBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = (canvas.width = canvas.parentElement?.offsetWidth || window.innerWidth);
    let height = (canvas.height = canvas.parentElement?.offsetHeight || window.innerHeight);

    // Mouse tracking for subtle interactive warping
    const mouse = { x: null, y: null, radius: 140 };

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    const handleMouseLeave = () => {
      mouse.x = null;
      mouse.y = null;
    };

    const parent = canvas.parentElement;
    if (parent) {
      parent.addEventListener('mousemove', handleMouseMove);
      parent.addEventListener('mouseleave', handleMouseLeave);
    }

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.offsetWidth;
      height = canvas.height = canvas.parentElement.offsetHeight;
      initParticles();
    };

    window.addEventListener('resize', handleResize);

    // Particle system (subtle density)
    const PARTICLE_COUNT = Math.min(Math.max(Math.floor(width / 24), 35), 65);
    let particles = [];

    const initParticles = () => {
      particles = [];
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const isCyan = Math.random() > 0.3;
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.32,
          vy: (Math.random() - 0.5) * 0.32,
          radius: Math.random() * 1.8 + 0.7,
          baseAlpha: Math.random() * 0.45 + 0.25,
          alpha: 0.3,
          pulseSpeed: Math.random() * 0.015 + 0.006,
          pulseOffset: Math.random() * Math.PI * 2,
          color: isCyan ? '46, 230, 255' : '148, 163, 184',
        });
      }
    };

    initParticles();

    let time = 0;

    const render = () => {
      time += 1;
      ctx.clearRect(0, 0, width, height);

      // 1. Draw subtle constellation connections between proximate stars
      const maxDist = 110;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.hypot(dx, dy);

          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.14;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(46, 230, 255, ${alpha})`;
            ctx.lineWidth = 0.75;
            ctx.stroke();
          }
        }
      }

      // 2. Mouse interactive connection threads
      if (mouse.x !== null && mouse.y !== null) {
        for (let i = 0; i < particles.length; i++) {
          const dx = mouse.x - particles[i].x;
          const dy = mouse.y - particles[i].y;
          const dist = Math.hypot(dx, dy);

          if (dist < mouse.radius) {
            const alpha = (1 - dist / mouse.radius) * 0.32;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = `rgba(46, 230, 255, ${alpha})`;
            ctx.lineWidth = 0.9;
            ctx.stroke();
          }
        }
      }

      // 3. Update & render each star/node
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        p.x += p.vx;
        p.y += p.vy;

        // Smooth boundary wrapping
        if (p.x < 0) p.x = width;
        else if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        else if (p.y > height) p.y = 0;

        // Breathing alpha pulse
        p.alpha = p.baseAlpha + Math.sin(time * p.pulseSpeed + p.pulseOffset) * 0.18;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color}, ${Math.max(0.08, p.alpha)})`;
        if (p.radius > 1.4) {
          ctx.shadowBlur = 7;
          ctx.shadowColor = '#2EE6FF';
        }
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      if (!reduce) animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      if (parent) {
        parent.removeEventListener('mousemove', handleMouseMove);
        parent.removeEventListener('mouseleave', handleMouseLeave);
      }
    };
  }, []);

  return (
    <div className="absolute inset-0 z-[2] overflow-hidden pointer-events-none">
      {/* Deep Space Ambient Nebula Glows */}
      <div className="absolute -top-36 -left-28 w-[520px] h-[520px] rounded-full bg-[#2EE6FF]/10 blur-[130px] animate-pulse-slow" />
      <div className="absolute top-1/4 -right-28 w-[480px] h-[480px] rounded-full bg-[#00F0FF]/8 blur-[130px] animate-drift-slow" />
      <div className="absolute -bottom-24 left-1/3 w-[400px] h-[400px] rounded-full bg-[#0369a1]/15 blur-[120px]" />

      {/* Subtle Space Grid Shimmer */}
      <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#2EE6FF_1px,transparent_1px)] [background-size:36px_36px]" />

      {/* Cosmic Constellation Canvas */}
      <canvas ref={canvasRef} className="w-full h-full block" />
    </div>
  );
}

/* ============================================================
   PIEZAS DE INTERACCIÓN
   ============================================================ */

/* Aparece al entrar en pantalla: sube, se enfoca y toma opacidad. */
function Reveal({ children, delay = 0, y = 24, className = '', as = 'div' }) {
  const M = motion[as];
  return (
    <M
      initial={{ opacity: 0, y, filter: 'blur(6px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay, ease: EASE }}
      className={className}
    >
      {children}
    </M>
  );
}

/* Texto que se revela palabra por palabra al hacer scroll (cada palabra sube desde una máscara). */
function WordsReveal({ text, className = '', delay = 0 }) {
  const words = text.split(' ');
  return (
    <motion.span
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-80px' }}
      transition={{ staggerChildren: 0.06, delayChildren: delay }}
      className={className}
      aria-label={text}
    >
      {words.map((w, i) => (
        <span key={i} aria-hidden="true" className="inline-block overflow-hidden pb-[0.12em] align-bottom">
          <motion.span
            className="inline-block"
            variants={{ hidden: { y: '110%', rotate: 4 }, show: { y: 0, rotate: 0, transition: { duration: 0.8, ease: EASE } } }}
          >
            {w}
          </motion.span>
          {i < words.length - 1 && '\u00A0'}
        </span>
      ))}
    </motion.span>
  );
}

function SectionHeader({ eyebrow, title, text, center = false }) {
  return (
    <div className={`mb-12 md:mb-16 ${center ? 'mx-auto text-center' : ''} max-w-2xl`}>
      <motion.span
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6 }}
        className="mb-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#2EE6FF]"
      >
        <motion.span
          initial={{ width: 0 }}
          whileInView={{ width: 32 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: EASE }}
          className="h-px bg-[#2EE6FF]"
          aria-hidden="true"
        />
        {eyebrow}
      </motion.span>
      <h2 className="text-3xl font-extrabold leading-[1.1] tracking-tight text-white [text-wrap:balance] sm:text-4xl md:text-5xl">
        <WordsReveal text={title} delay={0.1} />
      </h2>
      {text && (
        <Reveal delay={0.35} y={16} as="p" className="mt-5 text-base leading-relaxed text-[#CBD5E1] [text-wrap:pretty] sm:text-lg">
          {text}
        </Reveal>
      )}
    </div>
  );
}

/* Botón que se acerca levemente al cursor. */
function Magnetic({ children, className = '', ...props }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 15 });
  const sy = useSpring(y, { stiffness: 220, damping: 15 });
  const move = (e) => {
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.25);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.35);
  };
  const leave = () => { x.set(0); y.set(0); };
  return (
    <motion.a ref={ref} style={{ x: sx, y: sy }} onMouseMove={move} onMouseLeave={leave} whileTap={{ scale: 0.96 }} className={className} {...props}>
      {children}
    </motion.a>
  );
}

/* Cifra que cuenta desde cero al aparecer. */
function Counter({ n, pre, suf }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, n, { duration: 1.2, ease: EASE, onUpdate: (val) => setV(Math.round(val)) });
    return () => c.stop();
  }, [inView, n]);
  return <span ref={ref}>{pre}{v}{suf}</span>;
}

/* Palabra que rota en el titular. */
function Rotador() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((p) => (p + 1) % ROTA.length), 2400);
    return () => clearInterval(t);
  }, []);
  // Ambas palabras comparten la misma celda: la que sale y la que entra se cruzan sin mover el resto del texto.
  return (
    <span className="grid overflow-hidden pb-[0.08em]">
      <AnimatePresence initial={false}>
        <motion.span
          key={ROTA[i]}
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: '-100%', opacity: 0 }}
          transition={{ duration: 0.55, ease: EASE }}
          className="col-start-1 row-start-1 whitespace-nowrap text-[#2EE6FF]"
        >
          {ROTA[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/* Composición abstracta del hero: un núcleo de luz, órbitas y las formas básicas del diseño
   (curva Bézier, cuadrado, triángulo, círculo) flotando en capas que reaccionan al mouse. */
function Concepto() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 16 });
  const sy = useSpring(my, { stiffness: 60, damping: 16 });
  const capa = (d) => ({ x: useTransform(sx, (v) => v * d), y: useTransform(sy, (v) => v * d) });
  const c1 = capa(12), c2 = capa(26), c3 = capa(44), c4 = capa(-18);
  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const leave = () => { mx.set(0); my.set(0); };
  const flota = (dur, dy = 10, delay = 0) => ({
    animate: { y: [0, -dy, 0] },
    transition: { duration: dur, repeat: Infinity, ease: 'easeInOut', delay },
  });

  return (
    <div
      onMouseMove={move}
      onMouseLeave={leave}
      aria-hidden="true"
      className="relative mx-auto aspect-square w-full max-w-[300px] select-none sm:max-w-[380px] lg:max-w-[500px]"
    >
      {/* Halo que cambia de forma */}
      <motion.div style={c1} className="absolute inset-[14%]">
        <motion.div
          className="h-full w-full bg-gradient-to-br from-[#2EE6FF]/35 via-[#5B6CFF]/25 to-[#B05BFF]/30 blur-3xl"
          animate={{ borderRadius: ['42% 58% 63% 37% / 41% 44% 56% 59%', '62% 38% 41% 59% / 58% 61% 39% 42%', '42% 58% 63% 37% / 41% 44% 56% 59%'], rotate: [0, 40, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>

      {/* Órbitas inclinadas */}
      <motion.div style={c2} className="absolute inset-0 [perspective:900px]">
        {[
          { s: '92%', d: 38, tilt: 68, dash: '2 10', dot: '#2EE6FF' },
          { s: '70%', d: 26, tilt: 62, dash: '1 6', dot: '#B9A6FF' },
          { s: '50%', d: 18, tilt: 74, dash: '0', dot: '#7DF3FF' },
        ].map((o, i) => (
          <div key={i} className="absolute left-1/2 top-1/2" style={{ width: o.s, height: o.s, transform: `translate(-50%,-50%) rotateX(${o.tilt}deg) rotateZ(${i * 22}deg)` }}>
            <motion.div className="h-full w-full" animate={{ rotate: i % 2 ? -360 : 360 }} transition={{ duration: o.d, repeat: Infinity, ease: 'linear' }}>
              <svg viewBox="0 0 100 100" className="h-full w-full overflow-visible">
                <circle cx="50" cy="50" r="49" fill="none" stroke="rgba(203,213,225,0.38)" strokeWidth="0.6" strokeDasharray={o.dash} vectorEffect="non-scaling-stroke" />
                <circle cx="50" cy="1" r="1.6" fill={o.dot} style={{ filter: `drop-shadow(0 0 4px ${o.dot})` }} />
              </svg>
            </motion.div>
          </div>
        ))}
      </motion.div>

      {/* Núcleo de vidrio */}
      <motion.div style={c2} className="absolute inset-[33%]">
        <motion.div {...flota(6, 8)} className="relative h-full w-full overflow-hidden rounded-full border border-white/20 bg-gradient-to-br from-white/15 via-white/[0.04] to-transparent shadow-[inset_0_0_40px_rgba(46,230,255,0.25),0_0_60px_rgba(46,230,255,0.25)] backdrop-blur-md">
          <div className="absolute inset-0 opacity-40 [background-image:linear-gradient(rgba(255,255,255,0.18)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.18)_1px,transparent_1px)] [background-size:14px_14px] [mask-image:radial-gradient(circle,#000_30%,transparent_72%)]" />
          <div className="absolute left-[18%] top-[14%] h-[28%] w-[38%] rounded-full bg-white/30 blur-md" />
        </motion.div>
      </motion.div>

      {/* Curva Bézier con sus manejadores: la herramienta pluma */}
      <motion.div style={c3} className="absolute inset-0">
        <svg viewBox="0 0 500 500" className="h-full w-full overflow-visible">
          <motion.path
            d="M 70 330 C 150 150, 330 450, 440 210"
            fill="none"
            stroke="url(#gradPluma)"
            strokeWidth="2.5"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2.2, delay: 0.6, ease: EASE }}
          />
          <defs>
            <linearGradient id="gradPluma" x1="0" x2="1">
              <stop offset="0" stopColor="#2EE6FF" />
              <stop offset="1" stopColor="#B9A6FF" />
            </linearGradient>
          </defs>
          <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.2, duration: 0.6 }}>
            <line x1="70" y1="330" x2="150" y2="150" stroke="rgba(203,213,225,0.45)" strokeWidth="1" strokeDasharray="3 4" />
            <line x1="440" y1="210" x2="330" y2="450" stroke="rgba(203,213,225,0.45)" strokeWidth="1" strokeDasharray="3 4" />
            <rect x="64" y="324" width="12" height="12" fill="#080B10" stroke="#2EE6FF" strokeWidth="1.5" />
            <rect x="434" y="204" width="12" height="12" fill="#080B10" stroke="#B9A6FF" strokeWidth="1.5" />
            <circle cx="150" cy="150" r="5" fill="#2EE6FF" />
            <circle cx="330" cy="450" r="5" fill="#B9A6FF" />
          </motion.g>
        </svg>
      </motion.div>

      {/* Formas básicas flotando */}
      <motion.div style={c4} className="absolute inset-0">
        <motion.div {...flota(7, 14)} className="absolute left-[6%] top-[12%]">
          <motion.div animate={{ rotate: 360 }} transition={{ duration: 24, repeat: Infinity, ease: 'linear' }} className="h-12 w-12 rounded-xl border-2 border-[#2EE6FF]/70 sm:h-14 sm:w-14" />
        </motion.div>
        <motion.div {...flota(8, 12, 1)} className="absolute right-[4%] top-[18%]">
          <svg width="52" height="46" viewBox="0 0 52 46"><path d="M26 3 L49 43 L3 43 Z" fill="none" stroke="#B9A6FF" strokeWidth="2" strokeLinejoin="round" /></svg>
        </motion.div>
        <motion.div {...flota(6, 10, 0.5)} className="absolute bottom-[10%] left-[16%] h-9 w-9 rounded-full bg-gradient-to-br from-[#2EE6FF] to-[#5B6CFF] shadow-[0_0_24px_rgba(46,230,255,0.6)]" />
        <motion.div {...flota(9, 8, 1.6)} className="absolute bottom-[16%] right-[12%] grid grid-cols-4 gap-2 opacity-60">
          {Array.from({ length: 16 }).map((_, i) => (
            <span key={i} className="h-1 w-1 rounded-full bg-[#CBD5E1]" />
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
}

/* Tarjeta de proyecto con foco de luz que sigue al cursor. */
function ProjectCard({ project }) {
  const ref = useRef(null);
  const move = (e) => {
    const r = ref.current.getBoundingClientRect();
    ref.current.style.setProperty('--x', `${e.clientX - r.left}px`);
    ref.current.style.setProperty('--y', `${e.clientY - r.top}px`);
  };
  return (
    <motion.article
      ref={ref}
      onMouseMove={move}
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 260, damping: 22 }}
      className={`group relative h-full overflow-hidden rounded-3xl border border-[#1F2A3D] bg-[#101722] transition-colors duration-300 hover:border-[#2EE6FF]/50 focus-within:border-[#2EE6FF]`}
    >
      <div
        className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: 'radial-gradient(420px circle at var(--x) var(--y), rgba(46,230,255,0.12), transparent 60%)' }}
        aria-hidden="true"
      />
      <Link href={`/proyecto/${project.slug}`} className="relative z-20 flex h-full flex-col focus-visible:outline-none">
        <div className="relative aspect-[16/9] overflow-hidden">
          <img
            src={project.image}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
          />
          {project.tipos.includes('academico') && (
            <span className="absolute left-3 top-3 rounded-full border border-[#2EE6FF]/50 bg-[#06080C]/85 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-[#2EE6FF]">
              Proyecto académico
            </span>
          )}
        </div>
        <div className="flex flex-grow flex-col p-6">
          <h3 className="text-2xl font-extrabold tracking-tight text-white">{project.title}</h3>
          <p className="mt-1 text-sm font-semibold text-[#2EE6FF]/90">{project.subtitle}</p>
          <p className="mt-4 flex-grow text-[15px] leading-relaxed text-[#CBD5E1]">{project.description}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span key={tag} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[11px] font-semibold tracking-wide text-[#CBD5E1] transition-colors duration-300 group-hover:border-[#2EE6FF]/30 group-hover:text-white">
                {tag}
              </span>
            ))}
          </div>
          <span className="mt-7 inline-flex items-center gap-3 text-sm font-bold text-white">
            <span className="relative">
              Ver caso de estudio
              <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-[#2EE6FF] transition-transform duration-500 ease-out group-hover:scale-x-100" />
            </span>
            <span className="grid h-9 w-9 place-items-center rounded-full border border-[#2EE6FF]/40 text-[#2EE6FF] transition-all duration-300 group-hover:rotate-45 group-hover:border-[#2EE6FF] group-hover:bg-[#2EE6FF] group-hover:text-[#06080C]">
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </span>
        </div>
      </Link>
    </motion.article>
  );
}

/* Se guarda fuera del componente para que el filtro siga puesto al volver desde un caso. */
let filtroGuardado = 'todos';

/* Grilla de proyectos con filtros. Las tarjetas se reacomodan con animación. */
function Proyectos() {
  const [filtro, setFiltro] = useState(filtroGuardado);
  const elegir = (id) => { filtroGuardado = id; setFiltro(id); };
  const deTipo = (id) => PROJECTS_DATA.filter((p) => id === 'todos' || p.tipos.includes(id));
  const visibles = deTipo(filtro);
  return (
    <>
      <Reveal className="mb-10 flex flex-wrap gap-2.5" as="div">
        {FILTROS.map(([id, nombre]) => {
          const activo = filtro === id;
          return (
            <button
              key={id}
              type="button"
              aria-pressed={activo}
              onClick={() => elegir(id)}
              className={`relative inline-flex h-11 items-center gap-2 rounded-full border px-5 text-sm font-semibold transition-colors duration-300 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2EE6FF] ${activo ? 'border-transparent text-[#06080C]' : 'border-white/15 text-[#CBD5E1] hover:border-[#2EE6FF]/60 hover:text-white'}`}
            >
              {activo && <motion.span layoutId="filtro-activo" className="absolute -inset-px rounded-full bg-[#2EE6FF]" transition={{ type: 'spring', stiffness: 380, damping: 32 }} aria-hidden="true" />}
              <span className="relative">{nombre}</span>
              <span className={`relative text-xs tabular-nums ${activo ? 'text-[#06080C]/80' : 'text-[#94A3B8]'}`} aria-hidden="true">{deTipo(id).length}</span>
            </button>
          );
        })}
      </Reveal>
      <p className="sr-only" role="status">{`${visibles.length} proyectos`}</p>
      <ul className="relative grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visibles.map((project, idx) => (
            <motion.li
              key={project.id}
              layout
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-40px' }}
              exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.2 } }}
              transition={{ duration: 0.5, delay: (idx % 3) * 0.07, ease: EASE, layout: { duration: 0.45, ease: EASE } }}
            >
              <ProjectCard project={project} />
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </>
  );
}

/* ============================================================
   COMPONENTE PRINCIPAL
   ============================================================ */

export default function Portafolio() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('inicio');
  const [scrolled, setScrolled] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [enviado, setEnviado] = useState(false);
  const messageInputRef = useRef(null);

  const { scrollYProgress } = useScroll();
  const heroRef = useRef(null);
  const { scrollYProgress: heroP } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroY = useTransform(heroP, [0, 1], [0, 120]);
  const heroO = useTransform(heroP, [0, 0.8], [1, 0]);
  const progreso = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.3 });

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Sección activa del menú y cabecera compacta
  useEffect(() => {
    const ids = ['inicio', 'proyectos', 'acerca', 'servicios', 'contacto'];
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const pos = window.scrollY + 160;
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && pos >= el.offsetTop && pos < el.offsetTop + el.offsetHeight) {
          setActiveSection(id);
          break;
        }
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Bloquea el scroll con el menú móvil abierto
  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileMenuOpen]);

  const handleCotizar = (serviceTitle) => {
    setFormData((prev) => ({ ...prev, message: `Hola Roberto, me gustaría cotizar ${serviceTitle.charAt(0).toLowerCase() + serviceTitle.slice(1)} para un proyecto.` }));
    document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => messageInputRef.current?.focus({ preventScroll: true }), 700);
  };

  const copiarEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      showToast('Correo copiado');
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const response = await fetch(`https://formsubmit.co/ajax/${EMAIL}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          _subject: `Nuevo mensaje de ${formData.name} - Portafolio Roberto Munizaga`,
          _captcha: 'false',
          _template: 'table',
        }),
      });
      if (!response.ok) throw new Error('Error en el envío');
      setFormData({ name: '', email: '', message: '' });
      setEnviado(true);
      setTimeout(() => setEnviado(false), 4000);
    } catch {
      window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(`Contacto desde el portafolio - ${formData.name}`)}&body=${encodeURIComponent(`${formData.message}\n\n---\nDe: ${formData.name} (${formData.email})`)}`;
      showToast('Abriendo tu correo para completar el envío');
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputCls =
    'peer w-full rounded-xl border border-[#1F2A3D] bg-[#0F1520] px-4 pb-3 pt-6 text-[15px] text-white placeholder-transparent transition-all duration-300 focus:border-[#2EE6FF] focus:bg-[#111A27] focus:outline-none focus:ring-4 focus:ring-[#2EE6FF]/10';
  const labelCls =
    'pointer-events-none absolute left-4 top-2 text-[11px] font-semibold uppercase tracking-wider text-[#64748B] transition-all duration-200 peer-placeholder-shown:top-[18px] peer-placeholder-shown:text-[15px] peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal peer-focus:top-2 peer-focus:text-[11px] peer-focus:uppercase peer-focus:tracking-wider peer-focus:text-[#2EE6FF]';

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip bg-[#080B10] font-sans text-[#94A3B8] selection:bg-[#2EE6FF] selection:text-[#06080C]">
        {/* Barra de progreso de lectura */}
        <motion.div style={{ scaleX: progreso }} className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-[#2EE6FF] to-[#7DF3FF]" aria-hidden="true" />

        {/* Aviso */}
        <AnimatePresence>
          {toastMessage && (
            <motion.div
              role="status"
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 15, scale: 0.95 }}
              className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-xl border border-[#2EE6FF] bg-[#0E1520] px-5 py-3.5 text-white shadow-2xl shadow-[#2EE6FF]/10 backdrop-blur-md"
            >
              <span className="grid h-6 w-6 place-items-center rounded-full bg-[#2EE6FF]/10 text-[#2EE6FF]"><Check className="h-4 w-4 stroke-[2.5]" /></span>
              <p className="text-sm font-medium">{toastMessage}</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ============================ CABECERA ============================ */}
        <header className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${scrolled ? 'border-b border-[#1F2A3D]/70 bg-[#080B10]/80 backdrop-blur-xl' : 'border-b border-transparent bg-transparent'}`}>
          <div className={`mx-auto flex max-w-6xl items-center justify-between px-6 transition-all duration-500 ${scrolled ? 'h-16' : 'h-[76px]'}`}>
            <a href="#inicio" className="group flex items-center" aria-label="Roberto Munizaga, ir al inicio">
              <motion.span whileHover={{ rotate: -8, scale: 1.06 }} whileTap={{ scale: 0.92 }} className="grid h-10 w-10 place-items-center rounded-xl border border-[#1F2A3D] bg-[#0E1624] p-1.5 transition-colors group-hover:border-[#2EE6FF]/60">
                <img src="/logo.svg" alt="" className="h-full w-full object-contain" />
              </motion.span>
            </a>

            <nav className="hidden items-center gap-1 md:flex" aria-label="Principal">
              {NAV.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={activeSection === item.id ? 'true' : undefined}
                  className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300 ${activeSection === item.id ? 'text-white' : 'text-[#94A3B8] hover:text-white'}`}
                >
                  {activeSection === item.id && (
                    <motion.span layoutId="navPill" transition={{ type: 'spring', stiffness: 380, damping: 32 }} className="absolute inset-0 -z-10 rounded-full border border-[#2EE6FF]/30 bg-[#2EE6FF]/10" />
                  )}
                  {item.label}
                </a>
              ))}
              <Magnetic href="#contacto" className="ml-3 rounded-full bg-[#2EE6FF] px-5 py-2 text-sm font-bold text-[#06080C] transition-shadow duration-300 hover:shadow-[0_0_24px_rgba(46,230,255,0.45)]">
                Contacto
              </Magnetic>
            </nav>

            <button onClick={() => setMobileMenuOpen((o) => !o)} className="relative z-50 p-2 text-white md:hidden" aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={mobileMenuOpen}>
              <AnimatePresence mode="wait" initial={false}>
                <motion.span key={mobileMenuOpen ? 'x' : 'm'} initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }} className="block">
                  {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </header>

        {/* Menú móvil a pantalla completa */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ clipPath: 'circle(0% at calc(100% - 40px) 38px)' }}
              animate={{ clipPath: 'circle(150% at calc(100% - 40px) 38px)' }}
              exit={{ clipPath: 'circle(0% at calc(100% - 40px) 38px)' }}
              transition={{ duration: 0.6, ease: EASE }}
              className="fixed inset-0 z-30 flex flex-col justify-center bg-[#080B10]/[0.97] px-8 backdrop-blur-xl md:hidden"
            >
              <nav className="flex flex-col gap-2" aria-label="Móvil">
                {[...NAV, { id: 'contacto', label: 'Contacto' }].map((item, i) => (
                  <motion.a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setMobileMenuOpen(false)}
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.15 + i * 0.06, duration: 0.5, ease: EASE }}
                    className={`flex items-center justify-between border-b border-white/10 py-4 text-3xl font-extrabold tracking-tight ${activeSection === item.id ? 'text-[#2EE6FF]' : 'text-white'}`}
                  >
                    {item.label}
                    <ArrowRight className="h-6 w-6 opacity-40" aria-hidden="true" />
                  </motion.a>
                ))}
              </nav>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="mt-10 flex gap-3">
                {SOCIAL_LINKS.map((s) => (
                  <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.name} className="grid h-12 w-12 place-items-center rounded-xl border border-[#1F2A3D] text-[#CBD5E1]">
                    <s.icon className="h-5 w-5" />
                  </a>
                ))}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ============================ HERO ============================ */}
        <section id="inicio" ref={heroRef} className="relative flex min-h-[100svh] items-center overflow-hidden pb-16 pt-32">
          <div className="absolute inset-0 z-0 bg-cover bg-center" style={{ backgroundImage: 'url(/images/bg-img.jpg)' }} />
          <div className="absolute inset-0 z-[1] bg-gradient-to-b from-[#080B10]/70 via-[#080B10]/50 to-[#080B10]" />
          <FuturisticSpaceBackground />

          <motion.div style={{ y: heroY, opacity: heroO }} className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-12 px-6 lg:grid-cols-[1.15fr_1fr]">
            <div className="min-w-0">
              <motion.span
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: EASE }}
                className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-xs font-semibold tracking-wide text-[#CBD5E1] backdrop-blur"
              >
                <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#2EE6FF] opacity-70" /><span className="relative inline-flex h-2 w-2 rounded-full bg-[#2EE6FF]" /></span>
                Diseñador UX/UI y desarrollador front-end · Viña del Mar
              </motion.span>

              <h1 className="mt-7 font-extrabold tracking-tight text-white">
                <span className="block text-[2.1rem] leading-[1.08] sm:text-5xl lg:text-[3.4rem]">
                  {[['¡Hola!', ''], ['Soy', ''], ['Roberto Munizaga.', 'whitespace-nowrap text-[#2EE6FF]']].map(([w, cls], i) => (
                    <span key={w} className="inline-block overflow-hidden pb-[0.1em] align-bottom">
                      <motion.span
                        initial={{ y: '110%' }}
                        animate={{ y: 0 }}
                        transition={{ delay: 0.15 + i * 0.1, duration: 0.9, ease: EASE }}
                        className={`inline-block ${cls}`}
                      >
                        {w}
                        {i < 2 && '\u00A0'}
                      </motion.span>
                    </span>
                  ))}
                </span>
                <motion.span
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.8, ease: EASE }}
                  className="mt-4 block text-[1.45rem] font-bold leading-[1.2] text-[#CBD5E1] sm:text-3xl lg:text-[2.3rem]"
                >
                  Diseño y programo
                  <span className="sr-only"> apps móviles, sitios web, plataformas de datos e identidades visuales </span>
                  <span aria-hidden="true"><Rotador /></span>
                  con foco en las personas.
                </motion.span>
              </h1>

              <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55, duration: 0.8, ease: EASE }} className="mt-7 max-w-xl text-base leading-relaxed text-[#CBD5E1] sm:text-lg">
                Llevo cada proyecto de la investigación al código, y enseño diseño digital en INACAP.
              </motion.p>

              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7, duration: 0.8, ease: EASE }} className="mt-9 flex flex-wrap items-center gap-4">
                <Magnetic href="#proyectos" className="group inline-flex items-center gap-3 rounded-full bg-[#2EE6FF] px-7 py-3.5 text-sm font-bold text-[#06080C] transition-shadow duration-300 hover:shadow-[0_0_36px_rgba(46,230,255,0.5)]">
                  Ver proyectos
                  <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
                </Magnetic>
                <Magnetic href="#contacto" className="group inline-flex items-center gap-3 rounded-full border border-white/15 px-7 py-3.5 text-sm font-bold text-white transition-colors duration-300 hover:border-[#2EE6FF] hover:text-[#2EE6FF]">
                  Contactar
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Magnetic>
              </motion.div>

            </div>

            <div className="mt-4 lg:mt-0"><Concepto /></div>
          </motion.div>

          <motion.a
            href="#proyectos"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4 }}
            className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.25em] text-[#64748B] md:flex"
            aria-label="Ir a proyectos"
          >
            Desliza
            <span className="relative h-10 w-px overflow-hidden bg-white/10">
              <motion.span className="absolute left-0 top-0 h-4 w-px bg-[#2EE6FF]" animate={{ y: [-16, 40] }} transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }} />
            </span>
          </motion.a>
        </section>

        {/* ============================ PROYECTOS ============================ */}
        <section id="proyectos" className="scroll-mt-16 py-24 md:py-32">
          <div className="mx-auto max-w-6xl px-6">
            <SectionHeader eyebrow="Casos de estudio" title="Proyectos destacados" text="Cada caso muestra el proceso completo: investigación, decisiones de diseño, pruebas y desarrollo." />
            <Proyectos />
          </div>
        </section>

        {/* ============================ SOBRE MÍ ============================ */}
        <section id="acerca" className="scroll-mt-16 border-y border-[#1F2A3D]/50 bg-[#0A0E15] py-24 md:py-32">
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid gap-14 lg:grid-cols-[1.1fr_1fr]">
              <div>
                <SectionHeader
                  eyebrow="Sobre mí"
                  title="Diseño, código y docencia"
                  text="Soy diseñador integral, especializado en UX/UI y en el desarrollo de productos digitales. Diseño productos centrados en las personas, alineados con los objetivos del negocio y técnicamente viables, y los llevo hasta el front-end."
                />
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
                  {CIFRAS.map((c, i) => (
                    <Reveal key={c.label} delay={i * 0.1} className="flex items-center gap-4 rounded-2xl border border-[#1F2A3D] bg-[#101722] p-5 sm:block">
                      <p className="whitespace-nowrap text-2xl font-extrabold tracking-tight text-white sm:text-3xl"><Counter {...c} /></p>
                      <p className="text-sm leading-snug text-[#94A3B8] sm:mt-2">{c.label}</p>
                    </Reveal>
                  ))}
                </div>
                <div className="mt-12 space-y-6">
                  {SKILLS_DATA.map((g, gi) => (
                    <Reveal key={g.category} delay={gi * 0.08}>
                      <h3 className="mb-3 flex items-center gap-2 text-sm font-bold text-white"><g.icon className="h-4 w-4 text-[#2EE6FF]" aria-hidden="true" />{g.category}</h3>
                      <ul className="flex flex-wrap gap-2">
                        {g.items.map((it) => (
                          <motion.li key={it} whileHover={{ y: -3 }} className="cursor-default rounded-full border border-[#1F2A3D] bg-[#101722] px-3.5 py-1.5 text-sm text-[#E2E8F0] transition-colors duration-300 hover:border-[#2EE6FF]/50 hover:text-[#2EE6FF]">
                            {it}
                          </motion.li>
                        ))}
                      </ul>
                    </Reveal>
                  ))}
                </div>
              </div>

              <div>
                <Reveal className="relative mx-auto mb-14 max-w-[280px] sm:max-w-sm lg:mx-0">
                  <motion.div
                    whileHover={{ rotate: -1.5, scale: 1.02 }}
                    transition={{ type: 'spring', stiffness: 200, damping: 18 }}
                    className="relative overflow-hidden rounded-3xl border border-[#1F2A3D] bg-white shadow-[0_30px_60px_-20px_rgba(0,0,0,0.8)]"
                  >
                    <img src="/images/roberto.webp" alt="Retrato de Roberto Munizaga" className="block w-full" />
                  </motion.div>
                  <motion.span
                    initial={{ opacity: 0, y: 12, rotate: -4 }}
                    whileInView={{ opacity: 1, y: 0, rotate: -4 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4, duration: 0.6, ease: EASE }}
                    className="absolute -bottom-4 -left-3 rounded-full bg-[#2EE6FF] px-4 py-2 text-xs font-bold text-[#06080C] shadow-lg sm:-left-6"
                  >
                    Diseñador
                  </motion.span>
                </Reveal>
                <Reveal>
                  <h3 className="mb-8 text-sm font-bold uppercase tracking-[0.2em] text-[#2EE6FF]">Formando diseñadores</h3>
                </Reveal>
                <ol className="relative">
                  <motion.span
                    initial={{ scaleY: 0 }}
                    whileInView={{ scaleY: 1 }}
                    viewport={{ once: true, margin: '-80px' }}
                    transition={{ duration: 1.2, ease: EASE }}
                    className="absolute bottom-2 left-[5px] top-2 w-px origin-top bg-gradient-to-b from-[#2EE6FF] to-[#1F2A3D]"
                    aria-hidden="true"
                  />
                  {EXPERIENCIA.map((e, i) => (
                    <Reveal as="li" key={e.lugar} delay={0.1 + i * 0.08} className="group relative pb-9 pl-9 last:pb-0">
                      <span className={`absolute left-0 top-1.5 h-[11px] w-[11px] rounded-full border-2 transition-all duration-300 group-hover:scale-125 ${i === 0 ? 'border-[#2EE6FF] bg-[#2EE6FF] shadow-[0_0_12px_#2EE6FF]' : 'border-[#2EE6FF]/60 bg-[#0A0E15]'}`} aria-hidden="true" />
                      <p className="text-xs font-semibold text-[#64748B]">{e.periodo}</p>
                      <p className="mt-1 text-lg font-bold text-white transition-colors duration-300 group-hover:text-[#2EE6FF]">{e.lugar}</p>
                      <p className="text-sm text-[#CBD5E1]">{e.rol}</p>
                    </Reveal>
                  ))}
                </ol>
              </div>
            </div>

            <div className="mt-20">
              <Reveal>
                <h3 className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-[#2EE6FF]">En clases</h3>
                <p className="mb-8 text-[15px] text-[#CBD5E1]">Sesiones online con mis grupos de diseño UX/UI.</p>
              </Reveal>
              <div className="grid gap-5 md:grid-cols-2">
                {[
                  ['clase-online-1', 'Clase online por videollamada con estudiantes de diseño UX/UI'],
                  ['clase-online-2', 'Clase online por videollamada con otro grupo de diseño UX/UI'],
                  ['clase-online-3', 'Presentación en clase del prototipo móvil Mamatch en Figma'],
                  ['clase-online-4', 'Presentación en clase del contexto y la problemática de un proyecto UX/UI'],
                ].map(([f, alt], i) => (
                  <Reveal key={f} delay={(i % 2) * 0.12}>
                    <motion.figure
                      whileHover={{ y: -6 }}
                      transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                      className="group relative overflow-hidden rounded-2xl"
                    >
                      <img src={`/images/${f}.webp`} alt={alt} loading="lazy" className="block w-full brightness-110 contrast-[1.08] grayscale transition-all duration-700 ease-out group-hover:scale-[1.02] group-hover:brightness-100 group-hover:contrast-100 group-hover:grayscale-0" />
                      {/* Filtro bicolor de la marca: azul noche en las sombras y cian en las luces. Al pasar el mouse vuelve el color. */}
                      <span className="pointer-events-none absolute inset-0 bg-[#2EE6FF] opacity-60 mix-blend-multiply transition-opacity duration-700 group-hover:opacity-0" aria-hidden="true" />
                      <span className="pointer-events-none absolute inset-0 bg-[#0B2A5B] opacity-60 mix-blend-lighten transition-opacity duration-700 group-hover:opacity-0" aria-hidden="true" />
                    </motion.figure>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ============================ SERVICIOS ============================ */}
        <section id="servicios" className="scroll-mt-16 py-24 md:py-32">
          <div className="mx-auto max-w-6xl px-6">
            <SectionHeader eyebrow="Servicios" title="Cómo puedo ayudarte" />
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-6">
              {SERVICES_DATA.map((s, i) => (
                <Reveal key={s.id} delay={i * 0.08} className={`h-full ${i < 3 ? 'lg:col-span-2' : 'lg:col-span-3'} ${i === SERVICES_DATA.length - 1 ? 'sm:col-span-2' : ''}`}>
                  <motion.button
                    type="button"
                    onClick={() => handleCotizar(s.title)}
                    whileHover={{ y: -6 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                    className="group flex h-full w-full flex-col rounded-3xl border border-[#1F2A3D] bg-[#101722] p-7 text-left transition-colors duration-300 hover:border-[#2EE6FF]/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#2EE6FF]"
                  >
                    <span className="mb-6 grid h-12 w-12 place-items-center rounded-2xl border border-[#2EE6FF]/30 bg-[#2EE6FF]/10 text-[#2EE6FF] transition-all duration-500 group-hover:rotate-[-8deg] group-hover:scale-110 group-hover:bg-[#2EE6FF] group-hover:text-[#06080C]">
                      <s.icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <h3 className="text-xl font-bold tracking-tight text-white">{s.title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-[#CBD5E1]">{s.description}</p>
                    <ul className="mt-5 flex-grow space-y-2">
                      {s.features.map((f) => (
                        <li key={f} className="flex items-center gap-2 text-sm text-[#94A3B8]"><Check className="h-3.5 w-3.5 shrink-0 text-[#2EE6FF]" aria-hidden="true" />{f}</li>
                      ))}
                    </ul>
                    <span className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-[#2EE6FF]">
                      Cotizar
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" aria-hidden="true" />
                    </span>
                  </motion.button>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ============================ CONTACTO ============================ */}
        <section id="contacto" className="relative scroll-mt-16 overflow-hidden border-t border-[#1F2A3D]/50 py-24 md:py-32">
          <div className="pointer-events-none absolute -top-40 left-1/2 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-[#2EE6FF]/[0.06] blur-[120px]" aria-hidden="true" />
          <div className="relative mx-auto max-w-6xl px-6">
            <SectionHeader eyebrow="Contacto" title="Trabajemos juntos" text="¿Tienes un proyecto en mente? Cuéntame de qué se trata y te respondo a la brevedad." />

            <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
              <Reveal className="lg:col-span-7">
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="relative">
                      <input id="name" type="text" required placeholder="Nombre" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className={inputCls} />
                      <label htmlFor="name" className={labelCls}>Nombre</label>
                    </div>
                    <div className="relative">
                      <input id="email" type="email" required placeholder="Correo electrónico" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className={inputCls} />
                      <label htmlFor="email" className={labelCls}>Correo electrónico</label>
                    </div>
                  </div>
                  <div className="relative">
                    <textarea id="message" ref={messageInputRef} required rows={6} placeholder="Mensaje" value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} className={`${inputCls} resize-y`} />
                    <label htmlFor="message" className={labelCls}>Cuéntame sobre tu proyecto</label>
                  </div>
                  <motion.button
                    type="submit"
                    disabled={isSubmitting || enviado}
                    whileTap={{ scale: 0.98 }}
                    className={`group relative flex w-full items-center justify-center gap-2.5 overflow-hidden rounded-xl px-6 py-4 text-sm font-bold transition-all duration-300 disabled:cursor-default ${enviado ? 'bg-[#3EE0A0] text-[#06080C]' : 'bg-[#2EE6FF] text-[#06080C] hover:shadow-[0_0_30px_rgba(46,230,255,0.4)]'}`}
                  >
                    <AnimatePresence mode="wait" initial={false}>
                      {enviado ? (
                        <motion.span key="ok" initial={{ y: 16, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -16, opacity: 0 }} className="flex items-center gap-2">
                          <Check className="h-4 w-4 stroke-[3]" /> Mensaje enviado, gracias
                        </motion.span>
                      ) : (
                        <motion.span key="send" initial={{ y: 16, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -16, opacity: 0 }} className="flex items-center gap-2">
                          {isSubmitting ? 'Enviando…' : 'Enviar mensaje'}
                          <Send className={`h-4 w-4 transition-transform duration-300 ${isSubmitting ? 'translate-x-6 -translate-y-6 opacity-0' : 'group-hover:translate-x-1 group-hover:-translate-y-0.5'}`} />
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </motion.button>
                </form>
              </Reveal>

              <Reveal delay={0.1} className="space-y-3 lg:col-span-5">
                <div className="group flex items-center gap-4 rounded-2xl border border-[#1F2A3D] bg-[#101722] p-4 transition-colors duration-300 hover:border-[#2EE6FF]/40">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#2EE6FF]/10 text-[#2EE6FF]"><Mail className="h-5 w-5" /></span>
                  <a href={`mailto:${EMAIL}`} className="min-w-0 flex-grow">
                    <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">Correo</span>
                    <span className="block truncate text-sm font-medium text-[#E2E8F0] transition-colors group-hover:text-white">{EMAIL}</span>
                  </a>
                  <motion.button type="button" onClick={copiarEmail} whileTap={{ scale: 0.85 }} aria-label="Copiar correo" className="grid h-9 w-9 shrink-0 place-items-center rounded-lg text-[#64748B] transition-colors hover:bg-[#2EE6FF]/10 hover:text-[#2EE6FF]">
                    <Copy className="h-4 w-4" />
                  </motion.button>
                </div>
                <a href={TELEFONO.href} className="group flex items-center gap-4 rounded-2xl border border-[#1F2A3D] bg-[#101722] p-4 transition-colors duration-300 hover:border-[#2EE6FF]/40">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#2EE6FF]/10 text-[#2EE6FF] transition-transform duration-300 group-hover:rotate-12"><Phone className="h-5 w-5" /></span>
                  <span>
                    <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">Teléfono</span>
                    <span className="text-sm font-medium text-[#E2E8F0] transition-colors group-hover:text-white">{TELEFONO.texto}</span>
                  </span>
                </a>
                <a href="https://www.instagram.com/rob_uxd/" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 rounded-2xl border border-[#1F2A3D] bg-[#101722] p-4 transition-colors duration-300 hover:border-[#2EE6FF]/40">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#2EE6FF]/10 text-[#2EE6FF] transition-transform duration-300 group-hover:scale-110"><Instagram className="h-5 w-5" /></span>
                  <span className="flex-grow">
                    <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">Instagram</span>
                    <span className="text-sm font-medium text-[#E2E8F0] transition-colors group-hover:text-white">@rob_uxd</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#64748B] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#2EE6FF]" aria-hidden="true" />
                </a>
                <div className="flex items-center gap-4 rounded-2xl border border-[#1F2A3D] bg-[#101722] p-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#2EE6FF]/10 text-[#2EE6FF]"><MapPin className="h-5 w-5" /></span>
                  <span>
                    <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">Ubicación</span>
                    <span className="text-sm font-medium text-[#E2E8F0]">Viña del Mar, Chile</span>
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-3">
                  {SOCIAL_LINKS.map((s) => (
                    <motion.a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.name} whileHover={{ y: -4 }} whileTap={{ scale: 0.9 }} className="grid h-12 w-12 place-items-center rounded-xl border border-[#1F2A3D] bg-[#101722] text-[#CBD5E1] transition-colors duration-300 hover:border-[#2EE6FF] hover:text-[#2EE6FF]">
                      <s.icon className="h-5 w-5" />
                    </motion.a>
                  ))}
                  <a href="/CV_Roberto_Munizaga.pdf" download="CV_Roberto_Munizaga.pdf" className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl sm:ml-auto sm:w-auto border border-[#2EE6FF]/50 px-5 text-sm font-bold text-[#2EE6FF] transition-all duration-300 hover:bg-[#2EE6FF] hover:text-[#06080C]">
                    <Download className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
                    Descargar CV
                  </a>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <footer className="border-t border-[#1F2A3D]/40 pb-24 pt-8 text-center text-xs text-[#64748B] sm:pb-8">
          <p className="mx-auto max-w-6xl px-6">© 2026 Roberto Munizaga · Diseñado y desarrollado por mí</p>
        </footer>

        <Rasty />
      </div>
    </MotionConfig>
  );
}
