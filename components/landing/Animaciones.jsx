'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useMotionValue, useSpring, animate } from 'framer-motion';
import { EASE, DUR } from './datos';
import { OrbitaMarca, Dimensiones, nombrar } from './Orbita';

/* Sistema de movimiento: solo opacity y transform. Duraciones en datos.js (DUR). */

/* Aparece al entrar en pantalla: sube y toma opacidad. */
export function Reveal({ children, delay = 0, y = 20, className = '', as = 'div' }) {
  const M = motion[as];
  return (
    <M
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: DUR.revelar, delay, ease: EASE }}
      className={className}
    >
      {children}
    </M>
  );
}

/* Titular que se revela palabra por palabra. El lector de pantalla recibe la frase completa. */
export function WordsReveal({ text, className = '', delay = 0 }) {
  const words = text.split(' ');
  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <motion.span
        aria-hidden="true"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-60px' }}
        transition={{ staggerChildren: 0.045, delayChildren: delay }}
      >
        {words.map((w, i) => (
          <span key={i} className="inline-block overflow-hidden pb-[0.1em] align-bottom">
            <motion.span className="inline-block" variants={{ hidden: { y: '105%' }, show: { y: 0, transition: { duration: DUR.revelar + 0.1, ease: EASE } } }}>
              {w}
            </motion.span>
            {i < words.length - 1 && ' '}
          </span>
        ))}
      </motion.span>
    </span>
  );
}

/* Encabezado de sección. Todas comparten la misma firma: la marca orbital con las
   dimensiones que toca la sección encendidas, el índice, la etiqueta y las dimensiones nombradas.
   `dimensiones` vacío = solo el núcleo (el propósito). */
export function SectionHeader({ indice, eyebrow, title, text, dimensiones = [], className = '' }) {
  return (
    <header className={`mb-12 max-w-3xl md:mb-16 ${className}`}>
      <Reveal y={8} className="etiqueta flex flex-wrap items-center gap-x-3 gap-y-2">
        <OrbitaMarca activas={dimensiones} nucleo={dimensiones.length === 0} size={30} />
        {indice && <span className="text-t1">{indice}</span>}
        <span className="h-px w-6 bg-line-strong" aria-hidden="true" />
        <span>{eyebrow}</span>
        {dimensiones.length > 0 && (
          <>
            <span className="text-line-strong" aria-hidden="true">/</span>
            <span className="sr-only">Dimensiones: {nombrar(dimensiones)}.</span>
            <Dimensiones activas={dimensiones} className="normal-case tracking-[0.08em] text-t1" />
          </>
        )}
      </Reveal>
      <h2 className="mt-5 font-display text-d-h2 font-extrabold text-t1 [text-wrap:balance]">
        <WordsReveal text={title} delay={0.05} />
      </h2>
      {text && (
        <Reveal as="p" delay={0.15} y={12} className="mt-5 max-w-2xl text-b-lg text-t2 [text-wrap:pretty]">
          {text}
        </Reveal>
      )}
    </header>
  );
}

/* Enlace que se acerca levemente al cursor (solo con mouse; en táctil no hay mousemove). */
export function Magnetic({ children, className = '', ...props }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 20 });
  const sy = useSpring(y, { stiffness: 260, damping: 20 });
  const move = (e) => {
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.18);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.28);
  };
  const leave = () => { x.set(0); y.set(0); };
  return (
    <motion.a ref={ref} style={{ x: sx, y: sy }} onMouseMove={move} onMouseLeave={leave} whileTap={{ scale: 0.97 }} className={className} {...props}>
      {children}
    </motion.a>
  );
}

/* Cifra que cuenta desde cero al aparecer. El valor final está siempre en el DOM para lectores. */
export function Counter({ n, pre, suf }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setV(n); return; }
    const c = animate(0, n, { duration: 1, ease: EASE, onUpdate: (val) => setV(Math.round(val)) });
    return () => c.stop();
  }, [inView, n]);
  return (
    <span ref={ref}>
      <span className="sr-only">{pre}{n}{suf}</span>
      <span aria-hidden="true">{pre}{v}{suf}</span>
    </span>
  );
}
