'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, MotionConfig, useScroll, useSpring, useTransform } from 'framer-motion';
import { Send, Mail, Phone, MapPin, Download, ArrowRight, ArrowUpRight, ArrowDown, ArrowUp, Check, Copy, Menu, X, AlertCircle } from 'lucide-react';
import FuturisticSpaceBackground from '@/components/landing/Fondo';
import { Reveal, SectionHeader, Magnetic, Counter } from '@/components/landing/Animaciones';
import { SistemaOrbital, OrbitaMarca, DIMENSIONES, DIM, PROPOSITO } from '@/components/landing/Orbita';
import Proyectos from '@/components/landing/Proyectos';
import {
  EASE, DUR, NAV, CV, CIFRAS, DIMENSIONES_TEXTO, HERRAMIENTAS, EXPERIENCIA, FOTOS_CLASES,
  SERVICIOS_PRINCIPALES, SERVICIOS_COMPLEMENTARIOS, TELEFONO, EMAIL, SOCIAL_LINKS,
} from '@/components/landing/datos';

const SECCIONES = ['inicio', ...NAV.map((n) => n.id), 'contacto'];
const VACIO = { name: '', email: '', message: '' };

/* Validación del formulario: mensajes que dicen qué corregir, no solo que hay un error. */
function validar(campo, valor) {
  const v = valor.trim();
  if (campo === 'name') return v ? '' : 'Escribe tu nombre para saber cómo dirigirme a ti.';
  if (campo === 'email') {
    if (!v) return 'Escribe tu correo para poder responderte.';
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? '' : 'Revisa el correo: debería verse como nombre@correo.cl.';
  }
  if (campo === 'message') return v.length >= 10 ? '' : 'Cuéntame un poco más: al menos 10 caracteres.';
  return '';
}

/* Campo con etiqueta visible, ayuda y error vinculados para lectores de pantalla. */
function Campo({ id, label, error, as = 'input', inputRef, ...props }) {
  const Tag = as;
  const errorId = `${id}-error`;
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-t1">{label}</label>
      <Tag
        id={id}
        name={id}
        ref={inputRef}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={error ? errorId : undefined}
        className={`w-full rounded-xl border bg-surface px-4 py-3.5 text-base text-t1 placeholder:text-t3 transition-colors duration-200 focus:outline-none focus-visible:outline-none ${error ? 'border-error focus:border-error' : 'border-line hover:border-line-strong focus:border-accent'} ${as === 'textarea' ? 'min-h-[160px] resize-y' : ''}`}
        {...props}
      />
      {error && (
        <p id={errorId} className="mt-2 flex items-start gap-1.5 text-sm text-error">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" /> {error}
        </p>
      )}
    </div>
  );
}

export default function Portafolio() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('inicio');
  const [scrolled, setScrolled] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);
  const [formData, setFormData] = useState(VACIO);
  const [errores, setErrores] = useState({});
  const [estado, setEstado] = useState('idle'); // idle | enviando | ok | error
  const messageInputRef = useRef(null);

  const { scrollYProgress } = useScroll();
  const heroRef = useRef(null);
  const { scrollYProgress: heroP } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroY = useTransform(heroP, [0, 1], [0, 80]);
  const heroO = useTransform(heroP, [0, 0.85], [1, 0]);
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
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const pos = window.scrollY + 160;
      for (const id of SECCIONES) {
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
    setErrores((e) => ({ ...e, message: '' }));
    setEstado('idle');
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

  const cambiar = (campo) => (e) => {
    const valor = e.target.value;
    setFormData((f) => ({ ...f, [campo]: valor }));
    // Si el campo ya mostraba un error, se revalida mientras se escribe para quitarlo apenas se corrige.
    if (errores[campo]) setErrores((er) => ({ ...er, [campo]: validar(campo, valor) }));
  };
  const alSalir = (campo) => (e) => {
    if (e.target.value) setErrores((er) => ({ ...er, [campo]: validar(campo, e.target.value) }));
  };

  const mailtoRespaldo = `mailto:${EMAIL}?subject=${encodeURIComponent(`Contacto desde el portafolio - ${formData.name}`)}&body=${encodeURIComponent(`${formData.message}\n\n---\nDe: ${formData.name} (${formData.email})`)}`;

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    // Trampa anti-spam: las personas no ven este campo; si viene lleno, es un bot.
    if (form.elements._honey?.value) {
      setFormData(VACIO);
      setEstado('ok');
      return;
    }
    const nuevos = Object.fromEntries(Object.keys(VACIO).map((k) => [k, validar(k, formData[k])]));
    setErrores(nuevos);
    const primero = Object.keys(nuevos).find((k) => nuevos[k]);
    if (primero) {
      form.elements[primero]?.focus();
      return;
    }
    setEstado('enviando');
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
      setFormData(VACIO);
      setEstado('ok');
    } catch {
      // No se borra lo escrito: la persona puede reintentar o enviarlo desde su correo.
      setEstado('error');
    }
  };

  const linkNav = (activo) =>
    `relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 ${activo ? 'text-t1' : 'text-t2 hover:text-t1'}`;

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip bg-fondo font-sans text-t2">
        <a href="#proyectos" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-accent focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-fondo">
          Saltar a los proyectos
        </a>

        {/* Barra de progreso de lectura */}
        <motion.div style={{ scaleX: progreso }} className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-accent" aria-hidden="true" />

        {/* Aviso. La región viva existe siempre para que el lector de pantalla anuncie cada mensaje. */}
        <p className="sr-only" role="status" aria-live="polite">{toastMessage}</p>
        <AnimatePresence>
          {toastMessage && (
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: DUR.transicion, ease: EASE }}
              className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-xl border border-line bg-raised px-5 py-3.5 text-t1 shadow-2xl"
            >
              <Check className="h-4 w-4 text-accent" aria-hidden="true" />
              <p className="text-sm font-medium text-t1">{toastMessage}</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ============================ CABECERA ============================ */}
        <header className={`fixed inset-x-0 top-0 z-40 transition-[background-color,border-color] duration-350 ${scrolled ? 'border-b border-line bg-fondo/85 backdrop-blur-xl' : 'border-b border-transparent bg-transparent'}`}>
          <div className={`contenedor flex items-center justify-between transition-[height] duration-350 ${scrolled ? 'h-16' : 'h-[76px]'}`}>
            <a href="#inicio" className="group flex items-center gap-3" aria-label="Roberto Munizaga, ir al inicio">
              <span className="grid h-10 w-10 place-items-center rounded-xl border border-line bg-surface p-1.5 transition-colors duration-200 group-hover:border-line-strong">
                <img src="/logo.svg" alt="" width={52} height={48} className="h-full w-full object-contain" />
              </span>
              <span className="hidden leading-tight sm:block">
                <span className="block font-display text-[15px] font-bold text-t1">Roberto Munizaga</span>
                <span className="block font-mono text-[11px] uppercase tracking-[0.12em] text-t3">Product Designer</span>
              </span>
            </a>

            <nav className="hidden items-center gap-1 md:flex" aria-label="Principal">
              {NAV.map((item) => (
                <a key={item.id} href={`#${item.id}`} aria-current={activeSection === item.id ? 'true' : undefined} className={linkNav(activeSection === item.id)}>
                  {activeSection === item.id && (
                    <motion.span layoutId="navPill" transition={{ type: 'spring', stiffness: 420, damping: 36 }} className="absolute inset-0 -z-10 rounded-full bg-raised" />
                  )}
                  {item.label}
                </a>
              ))}
              <Magnetic href="#contacto" className="ml-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-fondo transition-colors duration-200 hover:bg-accent-hover">
                Contacto
              </Magnetic>
            </nav>

            <button ref={menuBtnRef} type="button" onClick={() => setMobileMenuOpen((o) => !o)} className="relative z-50 grid h-11 w-11 place-items-center rounded-xl text-t1 md:hidden" aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={mobileMenuOpen} aria-controls="menu-movil">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span key={mobileMenuOpen ? 'x' : 'm'} initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: DUR.micro }} className="block">
                  {mobileMenuOpen ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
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
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: DUR.transicion, ease: EASE }}
              className="fixed inset-0 z-30 flex flex-col bg-fondo px-5 pb-8 pt-24 md:hidden"
            >
              <nav className="flex flex-col" aria-label="Móvil">
                {[...NAV, { id: 'contacto', label: 'Contacto' }].map((item, i) => (
                  <motion.a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setMobileMenuOpen(false)}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 + i * 0.04, duration: DUR.transicion, ease: EASE }}
                    className={`flex min-h-[60px] items-center justify-between border-b border-line font-display text-3xl font-bold tracking-tight ${activeSection === item.id ? 'text-accent' : 'text-t1'}`}
                  >
                    {item.label}
                    <ArrowRight className="h-5 w-5 text-t3" aria-hidden="true" />
                  </motion.a>
                ))}
              </nav>
              <div className="mt-auto space-y-4">
                <a href={CV} download="CV_Roberto_Munizaga.pdf" className="flex h-12 items-center justify-center gap-2 rounded-full border border-line-strong text-sm font-semibold text-t1">
                  <Download className="h-4 w-4" aria-hidden="true" /> Descargar CV
                </a>
                <div className="flex gap-3">
                  {SOCIAL_LINKS.map((s) => (
                    <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer" aria-label={`${s.name} (se abre en otra pestaña)`} className="grid h-12 flex-1 place-items-center rounded-xl border border-line text-t2">
                      <s.icon className="h-5 w-5" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Todo lo que queda detrás del menú móvil: se vuelve inactivo mientras el menú está abierto */}
        <div ref={contenidoRef}>
          <main>
            {/* ============================ HERO ============================ */}
            <section id="inicio" ref={heroRef} aria-labelledby="titulo-hero" className="relative flex min-h-[100svh] items-center overflow-hidden pb-20 pt-28 md:pt-32">
              <img src="/images/bg-img.webp" alt="" width={1171} height={730} fetchPriority="high" decoding="async" className="absolute inset-0 z-0 h-full w-full object-cover opacity-70" />
              <div className="absolute inset-0 z-[1] bg-gradient-to-b from-fondo/80 via-fondo/40 to-fondo" />
              <FuturisticSpaceBackground />

              <motion.div style={{ y: heroY, opacity: heroO }} className="contenedor relative z-10 grid items-center gap-10 lg:grid-cols-12 lg:gap-6">
                <div className="min-w-0 lg:col-span-7">
                  <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: DUR.revelar, ease: EASE }} className="etiqueta flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span className="flex items-center gap-2 text-t1"><span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" /> Product Designer</span>
                    <span className="text-line-strong" aria-hidden="true">/</span>
                    <span>Viña del Mar, Chile</span>
                  </motion.p>

                  <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08, duration: DUR.revelar, ease: EASE }} className="mt-8 font-display text-xl font-medium text-t2 sm:text-2xl">
                    ¡Hola! Soy <span className="text-t1">Roberto Munizaga.</span>
                  </motion.p>

                  <h1 id="titulo-hero" className="mt-4 font-display text-d-hero font-extrabold text-t1 [text-wrap:balance]">
                    <span className="sr-only">Diseño experiencias digitales que simplifican lo complejo.</span>
                    <span aria-hidden="true">
                      {['Diseño experiencias', 'digitales que', 'simplifican lo complejo.'].map((linea, i) => (
                        <span key={linea} className="block overflow-hidden pb-[0.06em]">
                          <motion.span initial={{ y: '105%' }} animate={{ y: 0 }} transition={{ delay: 0.15 + i * 0.08, duration: 0.65, ease: EASE }} className={`block ${i === 2 ? 'text-accent' : ''}`}>
                            {linea}
                          </motion.span>
                        </span>
                      ))}
                    </span>
                  </h1>

                  <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45, duration: DUR.revelar, ease: EASE }} className="mt-8 max-w-[36rem] text-b-lg text-t2 [text-wrap:pretty]">
                    Soy diseñador UX/UI, desarrollador front-end y docente. Combino diseño, tecnología y pensamiento crítico para crear productos digitales útiles, intuitivos y accesibles.
                  </motion.p>

                  <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55, duration: DUR.revelar, ease: EASE }} className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
                    <Magnetic href="#proyectos" className="group inline-flex h-14 items-center justify-center gap-3 rounded-full bg-accent px-8 text-base font-semibold text-fondo transition-colors duration-200 hover:bg-accent-hover">
                      Explorar proyectos
                      <ArrowDown className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5" aria-hidden="true" />
                    </Magnetic>
                    <a href="#acerca" className="group inline-flex h-14 items-center justify-center gap-3 rounded-full border border-line-strong px-8 text-base font-semibold text-t1 transition-colors duration-200 hover:border-t2">
                      Conocer mi trayectoria
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                    </a>
                  </motion.div>

                  {/* Prueba rápida para quien tiene poco tiempo */}
                  <motion.ul initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.75, duration: DUR.revelar }} className="mt-12 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[13px] text-t3">
                    <li><span className="text-t1">7</span> casos de estudio</li>
                    <li><span className="text-t1">+4 años</span> formando diseñadores</li>
                    <li>Docente en <span className="text-t1">INACAP</span></li>
                  </motion.ul>
                </div>

                <div className="lg:col-span-5 lg:-mr-12">
                  <SistemaOrbital />
                </div>
              </motion.div>
            </section>

            {/* ============================ PROYECTOS ============================ */}
            <section id="proyectos" className="scroll-mt-16 py-24 md:py-36">
              <div className="contenedor">
                <div id="titulo-proyectos">
                  <SectionHeader indice="01" eyebrow="Casos de estudio" dimensiones={['diseno', 'tecnologia']} title="Proyectos seleccionados" text="Cada caso muestra el problema, mi rol, las decisiones de diseño y cómo se validó con personas reales." />
                </div>
                <Proyectos />
              </div>
            </section>

            {/* ============================ SOBRE MÍ ============================ */}
            <section id="acerca" className="scroll-mt-16 border-t border-line bg-surface/40 py-24 md:py-36">
              <div className="contenedor">
                <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
                  <div className="lg:col-span-7">
                    <div id="titulo-acerca">
                      <SectionHeader indice="02" eyebrow="Sobre mí" title="Diseño, código y docencia" dimensiones={['diseno', 'tecnologia', 'educacion']} />
                    </div>
                    <Reveal className="max-w-2xl space-y-5 text-b-lg text-t2 [text-wrap:pretty]">
                      <p>
                        Soy diseñador UX/UI y me especializo en productos digitales. Me interesa entender a las personas antes de dibujar una pantalla, y llevar cada decisión hasta el código.
                      </p>
                      <p>
                        Diseño productos centrados en quienes los usan, alineados con los objetivos del negocio y técnicamente viables. Esa mezcla de criterio y conocimiento técnico es la misma que llevo a mis clases.
                      </p>
                    </Reveal>

                    {/* Las tres dimensiones del sistema orbital, alrededor de un mismo propósito */}
                    <h3 className="etiqueta mt-16">Tres dimensiones, un propósito</h3>
                    <p className="mt-3 font-display text-xl font-bold text-t1">{PROPOSITO}</p>
                    <ol className="mt-8 grid gap-8 sm:grid-cols-3 sm:gap-6">
                      {DIMENSIONES.map((d, i) => (
                        <Reveal as="li" key={d.id} delay={i * 0.06} className="relative border-t border-line pt-5">
                          <span className="absolute -top-px left-0 h-0.5 w-12" style={{ background: d.color }} aria-hidden="true" />
                          <span className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.14em]" style={{ color: d.color }}>
                            <OrbitaMarca activas={[d.id]} size={22} /> {d.nombre}
                          </span>
                          <p className="mt-3 font-display text-lg font-bold leading-snug text-t1">{DIMENSIONES_TEXTO[d.id].titulo}</p>
                          <p className="mt-2 text-[15px] leading-relaxed text-t2">{DIMENSIONES_TEXTO[d.id].d}</p>
                        </Reveal>
                      ))}
                    </ol>
                  </div>

                  <div className="lg:col-span-4 lg:col-start-9">
                    <Reveal className="relative mx-auto max-w-[340px] lg:mx-0 lg:mt-24 lg:max-w-none">
                      <figure className="overflow-hidden rounded-[24px] border border-line bg-white">
                        <img src="/images/roberto.webp" alt="Retrato de Roberto Munizaga" width={552} height={680} loading="lazy" className="block h-auto w-full" />
                      </figure>
                      <p className="mt-4 font-mono text-xs text-t3">Viña del Mar, Chile</p>
                    </Reveal>
                  </div>
                </div>

                {/* Cifras y herramientas: datos, no adornos */}
                <dl className="mt-20 grid gap-px overflow-hidden rounded-[24px] border border-line bg-line sm:grid-cols-3">
                  {CIFRAS.map((c, i) => (
                    <Reveal key={c.label} delay={i * 0.06} className="flex flex-col gap-3 bg-fondo p-6 md:p-8">
                      <dt className="text-[15px] leading-snug text-t2">{c.label}</dt>
                      <dd className="order-first font-display text-5xl font-bold tracking-tight text-t1 md:text-6xl"><Counter {...c} /></dd>
                    </Reveal>
                  ))}
                </dl>

                <div className="mt-16 grid gap-8 md:grid-cols-3">
                  {HERRAMIENTAS.map((h, i) => (
                    <Reveal key={h.grupo} delay={i * 0.06}>
                      <h3 className="etiqueta">{h.grupo}</h3>
                      <p className="mt-3 text-[15px] leading-relaxed text-t1">{h.items}</p>
                    </Reveal>
                  ))}
                </div>
              </div>
            </section>

            {/* ============================ DOCENCIA ============================ */}
            <section id="docencia" className="scroll-mt-16 py-24 md:py-36">
              <div className="contenedor">
                <div id="titulo-docencia">
                  <SectionHeader
                    indice="03"
                    eyebrow="Docencia"
                    dimensiones={['educacion']}
                    title="Enseñar también es diseñar."
                    text="Desde 2022 formo diseñadores UX/UI en bootcamps, programas de empleabilidad y hoy en INACAP. Preparar una clase se parece a diseñar un producto: entender a quien aprende, ordenar la información y probar qué funciona."
                  />
                </div>

                {/* Fotografías reales en color: una principal y tres de apoyo */}
                <div className="grid gap-4 md:grid-cols-12 md:gap-5">
                  <Reveal className="md:col-span-8">
                    <figure className="overflow-hidden rounded-[24px] border border-line">
                      <img src={FOTOS_CLASES[0].src} alt={FOTOS_CLASES[0].alt} width={1200} height={500} loading="lazy" className="block aspect-[12/5] h-auto w-full object-cover" />
                    </figure>
                  </Reveal>
                  <div className="grid gap-4 sm:grid-cols-3 md:col-span-4 md:grid-cols-1 md:gap-5">
                    {FOTOS_CLASES.slice(1).map((f, i) => (
                      <Reveal key={f.src} delay={0.06 * (i + 1)}>
                        <figure className="overflow-hidden rounded-[18px] border border-line">
                          <img src={f.src} alt={f.alt} width={1200} height={500} loading="lazy" className="block aspect-[12/5] h-auto w-full object-cover" />
                        </figure>
                      </Reveal>
                    ))}
                  </div>
                </div>
                <p className="mt-4 font-mono text-xs text-t3">Sesiones online con mis grupos de diseño UX/UI.</p>

                <div className="mt-20 grid gap-10 lg:grid-cols-12">
                  <h3 className="font-display text-d-h3 font-bold text-t1 lg:col-span-4">Dónde he enseñado</h3>
                  <ol className="lg:col-span-8">
                    {EXPERIENCIA.map((e, i) => (
                      <Reveal as="li" key={e.lugar} delay={i * 0.04} className="grid gap-1 border-t border-line py-5 sm:grid-cols-12 sm:items-baseline sm:gap-6">
                        <span className="font-mono text-[13px] text-t3 sm:col-span-3">{e.periodo}</span>
                        <span className="font-display text-lg font-bold text-t1 sm:col-span-4">{e.lugar}</span>
                        <span className="text-[15px] text-t2 sm:col-span-5">{e.rol}</span>
                      </Reveal>
                    ))}
                  </ol>
                </div>
              </div>
            </section>

            {/* ============================ SERVICIOS ============================ */}
            <section id="servicios" className="scroll-mt-16 border-t border-line bg-surface/40 py-24 md:py-36">
              <div className="contenedor">
                <div id="titulo-servicios">
                  <SectionHeader indice="04" eyebrow="Servicios" dimensiones={['diseno', 'tecnologia', 'educacion']} title="Cómo puedo ayudarte" text="Dos áreas principales y otras tres que las complementan. Elige una y te escribo con una propuesta." />
                </div>

                <div className="grid gap-5 md:grid-cols-2">
                  {SERVICIOS_PRINCIPALES.map((s, i) => (
                    <Reveal key={s.id} delay={i * 0.06} className="h-full">
                      <article className="group relative flex h-full flex-col rounded-[24px] border border-line bg-fondo p-7 transition-colors duration-200 focus-within:border-accent hover:border-line-strong md:p-10">
                        <span className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.14em]" style={{ color: DIM[s.dimension].color }}>
                          <OrbitaMarca activas={[s.dimension]} size={22} /> {DIM[s.dimension].nombre} · Principal
                        </span>
                        <h3 className="mt-4 font-display text-d-h3 font-bold text-t1">{s.title}</h3>
                        <p className="mt-4 max-w-md text-b-lg text-t2">{s.description}</p>
                        <ul className="mt-8 flex-grow space-y-3 border-t border-line pt-6">
                          {s.features.map((f) => (
                            <li key={f} className="flex items-center gap-3 text-[15px] text-t1"><Check className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />{f}</li>
                          ))}
                        </ul>
                        <button
                          type="button"
                          onClick={() => handleCotizar(s.title)}
                          aria-label={`Cotizar ${s.title}`}
                          className="mt-10 inline-flex items-center gap-2 self-start text-[15px] font-semibold text-accent after:absolute after:inset-0 after:rounded-[24px] after:content-[''] focus-visible:outline-none"
                        >
                          Cotizar
                          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                        </button>
                      </article>
                    </Reveal>
                  ))}
                </div>

                <h3 className="etiqueta mt-16">Complementarios</h3>
                <ul className="mt-4">
                  {SERVICIOS_COMPLEMENTARIOS.map((s, i) => (
                    <Reveal as="li" key={s.id} delay={i * 0.05} className="border-b border-line first:border-t">
                      <button
                        type="button"
                        onClick={() => handleCotizar(s.title)}
                        aria-label={`Cotizar ${s.title}: ${s.description}`}
                        className="group grid w-full gap-2 py-6 text-left sm:grid-cols-12 sm:items-center sm:gap-6"
                      >
                        <span className="flex items-center gap-3 font-display text-xl font-bold text-t1 transition-colors duration-200 group-hover:text-accent sm:col-span-4">
                          <OrbitaMarca activas={[s.dimension]} size={22} />
                          {s.title}
                        </span>
                        <span className="text-[15px] leading-relaxed text-t2 sm:col-span-6">{s.description}</span>
                        <span className="inline-flex items-center gap-2 text-[15px] font-semibold text-t1 sm:col-span-2 sm:justify-end">
                          Cotizar <ArrowRight className="h-4 w-4 text-accent transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                        </span>
                      </button>
                    </Reveal>
                  ))}
                </ul>
              </div>
            </section>

            {/* ============================ CONTACTO ============================ */}
            <section id="contacto" className="relative scroll-mt-16 overflow-hidden py-24 md:py-36">
              <div className="pointer-events-none absolute -top-48 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-accent/[0.05] blur-[120px]" aria-hidden="true" />
              <div className="contenedor relative">
                <div id="titulo-contacto">
                  <SectionHeader indice="05" eyebrow="Contacto" title="¿Tienes un proyecto en mente?" text="Cuéntame de qué se trata y te respondo a la brevedad. Si prefieres, escríbeme directo al correo." />
                </div>

                <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-10">
                  <Reveal className="lg:col-span-7">
                    {estado === 'ok' ? (
                      <div role="status" className="rounded-[24px] border border-ok/40 bg-ok/[0.06] p-8 md:p-10">
                        <span className="grid h-12 w-12 place-items-center rounded-full bg-ok text-fondo"><Check className="h-6 w-6" aria-hidden="true" /></span>
                        <p className="mt-6 font-display text-2xl font-bold text-t1">Mensaje enviado. ¡Gracias!</p>
                        <p className="mt-2 text-t2">Lo recibí en mi correo y te respondo a la brevedad.</p>
                        <button type="button" onClick={() => setEstado('idle')} className="mt-8 text-[15px] font-semibold text-accent underline-offset-4 hover:underline">
                          Escribir otro mensaje
                        </button>
                      </div>
                    ) : (
                      <form onSubmit={handleSubmit} noValidate className="space-y-6" aria-describedby="nota-form">
                        <input type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
                        <div className="grid gap-6 sm:grid-cols-2">
                          <Campo id="name" label="Nombre" type="text" autoComplete="name" value={formData.name} onChange={cambiar('name')} onBlur={alSalir('name')} error={errores.name} />
                          <Campo id="email" label="Correo electrónico" type="email" autoComplete="email" inputMode="email" value={formData.email} onChange={cambiar('email')} onBlur={alSalir('email')} error={errores.email} />
                        </div>
                        <Campo id="message" as="textarea" label="Cuéntame sobre tu proyecto" rows={6} placeholder="Qué necesitas, para cuándo y cualquier detalle que sirva." inputRef={messageInputRef} value={formData.message} onChange={cambiar('message')} onBlur={alSalir('message')} error={errores.message} />

                        {estado === 'error' && (
                          <div role="alert" className="flex gap-3 rounded-xl border border-error/40 bg-error/[0.06] p-4 text-[15px] text-t1">
                            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-error" aria-hidden="true" />
                            <p>
                              No pude enviar el mensaje. Tu texto sigue aquí: inténtalo de nuevo o{' '}
                              <a href={mailtoRespaldo} className="font-semibold text-accent underline underline-offset-4">envíalo desde tu correo</a>.
                            </p>
                          </div>
                        )}

                        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                          <p id="nota-form" className="text-sm text-t3">Todos los campos son obligatorios.</p>
                          <motion.button
                            type="submit"
                            disabled={estado === 'enviando'}
                            whileTap={{ scale: 0.98 }}
                            className="group inline-flex h-14 items-center justify-center gap-2.5 rounded-full bg-accent px-8 text-base font-semibold text-fondo transition-colors duration-200 hover:bg-accent-hover disabled:cursor-wait disabled:opacity-70"
                          >
                            {estado === 'enviando' ? (
                              <>
                                <span className="h-4 w-4 animate-spin rounded-full border-2 border-fondo/30 border-t-fondo" aria-hidden="true" /> Enviando…
                              </>
                            ) : (
                              <>
                                Enviar mensaje
                                <Send className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                              </>
                            )}
                          </motion.button>
                        </div>
                      </form>
                    )}
                  </Reveal>

                  <Reveal delay={0.08} className="lg:col-span-4 lg:col-start-9">
                    <p className="etiqueta">Escríbeme directo</p>
                    <div className="mt-4 flex items-center gap-2">
                      <a href={`mailto:${EMAIL}`} className="min-w-0 break-all font-display text-xl font-bold text-t1 underline-offset-4 hover:text-accent hover:underline sm:text-2xl lg:text-xl xl:text-2xl">{EMAIL}</a>
                      <button type="button" onClick={copiarEmail} aria-label="Copiar correo" className="grid h-11 w-11 shrink-0 place-items-center rounded-xl text-t2 transition-colors duration-200 hover:bg-raised hover:text-t1">
                        <Copy className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>

                    <ul className="mt-8 border-t border-line">
                      <li className="border-b border-line">
                        <a href={TELEFONO.href} className="group flex min-h-[56px] items-center gap-4 text-[15px] text-t1">
                          <Phone className="h-4 w-4 text-t3" aria-hidden="true" /> {TELEFONO.texto}
                        </a>
                      </li>
                      {SOCIAL_LINKS.map((s) => (
                        <li key={s.name} className="border-b border-line">
                          <a href={s.url} target="_blank" rel="noopener noreferrer" className="group flex min-h-[56px] items-center gap-4 text-[15px] text-t1">
                            <s.icon className="h-4 w-4 text-t3" aria-hidden="true" />
                            <span className="flex-grow">{s.name} <span className="text-t3">· {s.usuario}</span></span>
                            <span className="sr-only">(se abre en otra pestaña)</span>
                            <ArrowUpRight className="h-4 w-4 text-t3 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" aria-hidden="true" />
                          </a>
                        </li>
                      ))}
                      <li className="flex min-h-[56px] items-center gap-4 border-b border-line text-[15px] text-t2">
                        <MapPin className="h-4 w-4 text-t3" aria-hidden="true" /> Viña del Mar, Chile
                      </li>
                    </ul>

                    <a href={CV} download="CV_Roberto_Munizaga.pdf" className="group mt-8 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border border-line-strong px-6 text-[15px] font-semibold text-t1 transition-colors duration-200 hover:border-t2">
                      <Download className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5" aria-hidden="true" />
                      Descargar CV (PDF)
                    </a>
                  </Reveal>
                </div>
              </div>
            </section>
          </main>

          {/* ============================ FOOTER ============================ */}
          <footer className="border-t border-line">
            <div className="contenedor py-14 md:py-20">
              <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-8">
                <OrbitaMarca size={64} />
                <p className="max-w-3xl font-display text-d-h3 font-bold text-t1 [text-wrap:balance]">
                  Diseño con criterio, construyo con tecnología y comparto lo que aprendo.
                </p>
              </div>
              <div className="mt-12 flex flex-col gap-8 border-t border-line pt-8 md:flex-row md:items-center md:justify-between">
                <nav aria-label="Pie de página" className="flex flex-wrap gap-x-6 gap-y-3 text-sm">
                  {[...NAV, { id: 'contacto', label: 'Contacto' }].map((n) => (
                    <a key={n.id} href={`#${n.id}`} className="text-t2 transition-colors duration-200 hover:text-t1">{n.label}</a>
                  ))}
                  <a href={CV} download="CV_Roberto_Munizaga.pdf" className="text-t2 transition-colors duration-200 hover:text-t1">CV</a>
                </nav>
                <div className="flex items-center justify-between gap-6 md:justify-end">
                  <p className="font-mono text-xs text-t3">© 2026 Roberto Munizaga · Diseñado y programado por mí</p>
                  <a href="#inicio" className="group inline-flex h-11 items-center gap-2 rounded-full border border-line px-4 text-sm font-medium text-t1 transition-colors duration-200 hover:border-line-strong">
                    Volver arriba <ArrowUp className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </footer>
        </div>
      </div>
    </MotionConfig>
  );
}
