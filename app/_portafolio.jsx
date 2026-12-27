'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, MotionConfig, useScroll, useSpring, useTransform } from 'framer-motion';
import { Send, Mail, Phone, MapPin, Instagram, Download, ArrowRight, ArrowUpRight, ArrowDown, Check, Copy, Menu, X } from 'lucide-react';
import FuturisticSpaceBackground from '@/components/landing/Fondo';
import { Reveal, SectionHeader, Magnetic, Counter } from '@/components/landing/Animaciones';
import { Concepto, Rotador } from '@/components/landing/Concepto';
import Proyectos from '@/components/landing/Proyectos';
import { EASE, NAV, CIFRAS, SKILLS_DATA, EXPERIENCIA, SERVICES_DATA, TELEFONO, EMAIL, SOCIAL_LINKS } from '@/components/landing/datos';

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

  const toastTimer = useRef(null);
  const showToast = (msg) => {
    setToastMessage(msg);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToastMessage(null), 3500);
  };
  useEffect(() => () => clearTimeout(toastTimer.current), []);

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

  // Con el menú móvil abierto: bloquea el scroll, deja inactivo el resto de la página,
  // lleva el foco al menú y se cierra con Escape (devolviendo el foco al botón).
  const menuRef = useRef(null);
  const menuBtnRef = useRef(null);
  const contenidoRef = useRef(null);
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const contenido = contenidoRef.current;
    document.body.style.overflow = 'hidden';
    if (contenido) contenido.inert = true;
    const t = setTimeout(() => menuRef.current?.querySelector('a')?.focus(), 150);
    const onKey = (e) => {
      if (e.key === 'Escape') { setMobileMenuOpen(false); menuBtnRef.current?.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(t);
      document.body.style.overflow = '';
      if (contenido) contenido.inert = false;
      document.removeEventListener('keydown', onKey);
    };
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
    // Trampa anti-spam: las personas no ven este campo; si viene lleno, es un bot.
    if (e.currentTarget.elements._honey?.value) {
      setFormData({ name: '', email: '', message: '' });
      setEnviado(true);
      return;
    }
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
    'peer w-full rounded-xl border border-[#1F2A3D] bg-[#0F1520] px-4 pb-3 pt-6 text-[15px] text-white placeholder-transparent transition-all duration-300 focus:border-accent focus:bg-[#111A27] focus:outline-none focus:ring-4 focus:ring-accent/10';
  const labelCls =
    'pointer-events-none absolute left-4 top-2 text-[11px] font-semibold uppercase tracking-wider text-[#8A97AB] transition-all duration-200 peer-placeholder-shown:top-[18px] peer-placeholder-shown:text-[15px] peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal peer-focus:top-2 peer-focus:text-[11px] peer-focus:uppercase peer-focus:tracking-wider peer-focus:text-accent';

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip bg-[#080B10] font-sans text-[#94A3B8] selection:bg-accent selection:text-[#06080C]">
        {/* Barra de progreso de lectura */}
        <motion.div style={{ scaleX: progreso }} className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-accent to-[#7DF3FF]" aria-hidden="true" />

        {/* Aviso. La región viva existe siempre para que el lector de pantalla anuncie cada mensaje. */}
        <p className="sr-only" role="status" aria-live="polite">{toastMessage}</p>
        <AnimatePresence>
          {toastMessage && (
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 15, scale: 0.95 }}
              className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-xl border border-accent bg-[#0E1520] px-5 py-3.5 text-white shadow-2xl shadow-accent/10 backdrop-blur-md"
            >
              <span className="grid h-6 w-6 place-items-center rounded-full bg-accent/10 text-accent"><Check className="h-4 w-4 stroke-[2.5]" /></span>
              <p className="text-sm font-medium text-white">{toastMessage}</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ============================ CABECERA ============================ */}
        <header className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${scrolled ? 'border-b border-[#1F2A3D]/70 bg-[#080B10]/80 backdrop-blur-xl' : 'border-b border-transparent bg-transparent'}`}>
          <div className={`mx-auto flex max-w-6xl items-center justify-between px-6 transition-all duration-500 ${scrolled ? 'h-16' : 'h-[76px]'}`}>
            <a href="#inicio" className="group flex items-center" aria-label="Roberto Munizaga, ir al inicio">
              <motion.span whileHover={{ rotate: -8, scale: 1.06 }} whileTap={{ scale: 0.92 }} className="grid h-10 w-10 place-items-center rounded-xl border border-[#1F2A3D] bg-[#0E1624] p-1.5 transition-colors group-hover:border-accent/60">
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
                    <motion.span layoutId="navPill" transition={{ type: 'spring', stiffness: 380, damping: 32 }} className="absolute inset-0 -z-10 rounded-full border border-accent/30 bg-accent/10" />
                  )}
                  {item.label}
                </a>
              ))}
              <Magnetic href="#contacto" className="ml-3 rounded-full bg-accent px-5 py-2 text-sm font-bold text-[#06080C] transition-shadow duration-300 hover:shadow-[0_0_24px_rgba(46,230,255,0.45)]">
                Contacto
              </Magnetic>
            </nav>

            <button ref={menuBtnRef} type="button" onClick={() => setMobileMenuOpen((o) => !o)} className="relative z-50 grid h-11 w-11 place-items-center text-white md:hidden" aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={mobileMenuOpen} aria-controls="menu-movil">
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
              ref={menuRef}
              id="menu-movil"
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
                    className={`flex items-center justify-between border-b border-white/10 py-4 text-3xl font-extrabold tracking-tight ${activeSection === item.id ? 'text-accent' : 'text-white'}`}
                  >
                    {item.label}
                    <ArrowRight className="h-6 w-6 opacity-40" aria-hidden="true" />
                  </motion.a>
                ))}
              </nav>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="mt-10 flex gap-3">
                {SOCIAL_LINKS.map((s) => (
                  <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.name} className="grid h-12 w-12 place-items-center rounded-xl border border-[#1F2A3D] text-[#CBD5E1]">
                    <s.icon className="h-5 w-5" aria-hidden="true" />
                  </a>
                ))}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Todo lo que queda detrás del menú móvil: se vuelve inactivo mientras el menú está abierto */}
        <div ref={contenidoRef}>
        {/* ============================ HERO ============================ */}
        <section id="inicio" ref={heroRef} className="relative flex min-h-[100svh] items-center overflow-hidden pb-16 pt-32">
          <img src="/images/bg-img.webp" alt="" width={1171} height={730} fetchpriority="high" decoding="async" className="absolute inset-0 z-0 h-full w-full object-cover" />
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
                <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-70" /><span className="relative inline-flex h-2 w-2 rounded-full bg-accent" /></span>
                Diseñador UX/UI y desarrollador front-end · Viña del Mar
              </motion.span>

              <h1 className="mt-7 font-extrabold tracking-tight text-white">
                <span className="block text-[2.1rem] leading-[1.08] sm:text-5xl lg:text-[3.4rem]">
                  {[['¡Hola!', ''], ['Soy', ''], ['Roberto Munizaga.', 'whitespace-nowrap text-accent']].map(([w, cls], i) => (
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
                <Magnetic href="#proyectos" className="group inline-flex items-center gap-3 rounded-full bg-accent px-7 py-3.5 text-sm font-bold text-[#06080C] transition-shadow duration-300 hover:shadow-[0_0_36px_rgba(46,230,255,0.5)]">
                  Ver proyectos
                  <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
                </Magnetic>
                <Magnetic href="#contacto" className="group inline-flex items-center gap-3 rounded-full border border-white/15 px-7 py-3.5 text-sm font-bold text-white transition-colors duration-300 hover:border-accent hover:text-accent">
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
            className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.25em] text-[#8A97AB] md:flex"
            aria-label="Ir a proyectos"
          >
            Desliza
            <span className="relative h-10 w-px overflow-hidden bg-white/10">
              <motion.span className="absolute left-0 top-0 h-4 w-px bg-accent" animate={{ y: [-16, 40] }} transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }} />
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
                      <h3 className="mb-3 flex items-center gap-2 text-sm font-bold text-white"><g.icon className="h-4 w-4 text-accent" aria-hidden="true" />{g.category}</h3>
                      <ul className="flex flex-wrap gap-2">
                        {g.items.map((it) => (
                          <motion.li key={it} whileHover={{ y: -3 }} className="cursor-default rounded-full border border-[#1F2A3D] bg-[#101722] px-3.5 py-1.5 text-sm text-[#E2E8F0] transition-colors duration-300 hover:border-accent/50 hover:text-accent">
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
                    <img src="/images/roberto.webp" alt="Retrato de Roberto Munizaga" width={552} height={680} loading="lazy" className="block h-auto w-full" />
                  </motion.div>
                  <motion.span
                    initial={{ opacity: 0, y: 12, rotate: -4 }}
                    whileInView={{ opacity: 1, y: 0, rotate: -4 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4, duration: 0.6, ease: EASE }}
                    className="absolute -bottom-4 -left-3 rounded-full bg-accent px-4 py-2 text-xs font-bold text-[#06080C] shadow-lg sm:-left-6"
                  >
                    Diseñador
                  </motion.span>
                </Reveal>
                <Reveal>
                  <h3 className="mb-8 text-sm font-bold uppercase tracking-[0.2em] text-accent">Formando diseñadores</h3>
                </Reveal>
                <ol className="relative">
                  <motion.span
                    initial={{ scaleY: 0 }}
                    whileInView={{ scaleY: 1 }}
                    viewport={{ once: true, margin: '-80px' }}
                    transition={{ duration: 1.2, ease: EASE }}
                    className="absolute bottom-2 left-[5px] top-2 w-px origin-top bg-gradient-to-b from-accent to-[#1F2A3D]"
                    aria-hidden="true"
                  />
                  {EXPERIENCIA.map((e, i) => (
                    <Reveal as="li" key={e.lugar} delay={0.1 + i * 0.08} className="group relative pb-9 pl-9 last:pb-0">
                      <span className={`absolute left-0 top-1.5 h-[11px] w-[11px] rounded-full border-2 transition-all duration-300 group-hover:scale-125 ${i === 0 ? 'border-accent bg-accent shadow-[0_0_12px_#2EE6FF]' : 'border-accent/60 bg-[#0A0E15]'}`} aria-hidden="true" />
                      <p className="text-xs font-semibold text-[#8A97AB]">{e.periodo}</p>
                      <p className="mt-1 text-lg font-bold text-white transition-colors duration-300 group-hover:text-accent">{e.lugar}</p>
                      <p className="text-sm text-[#CBD5E1]">{e.rol}</p>
                    </Reveal>
                  ))}
                </ol>
              </div>
            </div>

            <div className="mt-20">
              <Reveal>
                <h3 className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-accent">En clases</h3>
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
                      <span className="pointer-events-none absolute inset-0 bg-accent opacity-60 mix-blend-multiply transition-opacity duration-700 group-hover:opacity-0" aria-hidden="true" />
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
                  {/* Tarjeta completa clicable: el botón "Cotizar" se estira sobre ella con ::after,
                      así el botón solo contiene su texto (un botón no puede contener listas). */}
                  <motion.article
                    whileHover={{ y: -6 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                    className="group relative flex h-full w-full cursor-pointer flex-col rounded-3xl border border-[#1F2A3D] bg-[#101722] p-7 text-left transition-colors duration-300 hover:border-accent/50 focus-within:border-accent"
                  >
                    <span className="mb-6 grid h-12 w-12 place-items-center rounded-2xl border border-accent/30 bg-accent/10 text-accent transition-all duration-500 group-hover:rotate-[-8deg] group-hover:scale-110 group-hover:bg-accent group-hover:text-[#06080C]">
                      <s.icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <h3 className="text-xl font-bold tracking-tight text-white">{s.title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-[#CBD5E1]">{s.description}</p>
                    <ul className="mt-5 flex-grow space-y-2">
                      {s.features.map((f) => (
                        <li key={f} className="flex items-center gap-2 text-sm text-[#94A3B8]"><Check className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />{f}</li>
                      ))}
                    </ul>
                    <button
                      type="button"
                      onClick={() => handleCotizar(s.title)}
                      aria-label={`Cotizar ${s.title}`}
                      className="mt-7 inline-flex items-center gap-2 self-start text-sm font-bold text-accent after:absolute after:inset-0 after:rounded-3xl after:content-[''] focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-accent"
                    >
                      Cotizar
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" aria-hidden="true" />
                    </button>
                  </motion.article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ============================ CONTACTO ============================ */}
        <section id="contacto" className="relative scroll-mt-16 overflow-hidden border-t border-[#1F2A3D]/50 py-24 md:py-32">
          <div className="pointer-events-none absolute -top-40 left-1/2 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-accent/[0.06] blur-[120px]" aria-hidden="true" />
          <div className="relative mx-auto max-w-6xl px-6">
            <SectionHeader eyebrow="Contacto" title="Trabajemos juntos" text="¿Tienes un proyecto en mente? Cuéntame de qué se trata y te respondo a la brevedad." />

            <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
              <Reveal className="lg:col-span-7">
                <form onSubmit={handleSubmit} className="space-y-4">
                  <input type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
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
                    className={`group relative flex w-full items-center justify-center gap-2.5 overflow-hidden rounded-xl px-6 py-4 text-sm font-bold transition-all duration-300 disabled:cursor-default ${enviado ? 'bg-[#3EE0A0] text-[#06080C]' : 'bg-accent text-[#06080C] hover:shadow-[0_0_30px_rgba(46,230,255,0.4)]'}`}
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
                <div className="group flex items-center gap-4 rounded-2xl border border-[#1F2A3D] bg-[#101722] p-4 transition-colors duration-300 hover:border-accent/40">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent"><Mail className="h-5 w-5" /></span>
                  <a href={`mailto:${EMAIL}`} className="min-w-0 flex-grow">
                    <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#8A97AB]">Correo</span>
                    <span className="block truncate text-sm font-medium text-[#E2E8F0] transition-colors group-hover:text-white">{EMAIL}</span>
                  </a>
                  <motion.button type="button" onClick={copiarEmail} whileTap={{ scale: 0.85 }} aria-label="Copiar correo" className="grid h-9 w-9 shrink-0 place-items-center rounded-lg text-[#8A97AB] transition-colors hover:bg-accent/10 hover:text-accent">
                    <Copy className="h-4 w-4" />
                  </motion.button>
                </div>
                <a href={TELEFONO.href} className="group flex items-center gap-4 rounded-2xl border border-[#1F2A3D] bg-[#101722] p-4 transition-colors duration-300 hover:border-accent/40">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent transition-transform duration-300 group-hover:rotate-12"><Phone className="h-5 w-5" /></span>
                  <span>
                    <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#8A97AB]">Teléfono</span>
                    <span className="text-sm font-medium text-[#E2E8F0] transition-colors group-hover:text-white">{TELEFONO.texto}</span>
                  </span>
                </a>
                <a href="https://www.instagram.com/rob_uxd/" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 rounded-2xl border border-[#1F2A3D] bg-[#101722] p-4 transition-colors duration-300 hover:border-accent/40">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent transition-transform duration-300 group-hover:scale-110"><Instagram className="h-5 w-5" /></span>
                  <span className="flex-grow">
                    <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#8A97AB]">Instagram</span>
                    <span className="text-sm font-medium text-[#E2E8F0] transition-colors group-hover:text-white">@rob_uxd</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#8A97AB] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" aria-hidden="true" />
                </a>
                <div className="flex items-center gap-4 rounded-2xl border border-[#1F2A3D] bg-[#101722] p-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent"><MapPin className="h-5 w-5" /></span>
                  <span>
                    <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#8A97AB]">Ubicación</span>
                    <span className="text-sm font-medium text-[#E2E8F0]">Viña del Mar, Chile</span>
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-3">
                  {SOCIAL_LINKS.map((s) => (
                    <motion.a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.name} whileHover={{ y: -4 }} whileTap={{ scale: 0.9 }} className="grid h-12 w-12 place-items-center rounded-xl border border-[#1F2A3D] bg-[#101722] text-[#CBD5E1] transition-colors duration-300 hover:border-accent hover:text-accent">
                      <s.icon className="h-5 w-5" />
                    </motion.a>
                  ))}
                  <a href="/CV_Roberto_Munizaga.pdf" download="CV_Roberto_Munizaga.pdf" className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl sm:ml-auto sm:w-auto border border-accent/50 px-5 text-sm font-bold text-accent transition-all duration-300 hover:bg-accent hover:text-[#06080C]">
                    <Download className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
                    Descargar CV
                  </a>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <footer className="border-t border-[#1F2A3D]/40 pb-8 pt-8 text-center text-xs text-[#94A3B8]">
          <p className="mx-auto max-w-6xl px-6">© 2026 Roberto Munizaga · Diseñado y desarrollado por mí</p>
        </footer>

        </div>
      </div>
    </MotionConfig>
  );
}
