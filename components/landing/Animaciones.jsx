'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useMotionValue, useSpring, animate } from 'framer-motion';
import { EASE } from './datos';

/* ============================================================
   PIEZAS DE INTERACCIÓN
   ============================================================ */

/* Aparece al entrar en pantalla: sube, se enfoca y toma opacidad. */
export function Reveal({ children, delay = 0, y = 24, className = '', as = 'div' }) {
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
export function WordsReveal({ text, className = '', delay = 0 }) {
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

export function SectionHeader({ eyebrow, title, text, center = false }) {
  return (
    <div className={`mb-12 md:mb-16 ${center ? 'mx-auto text-center' : ''} max-w-2xl`}>
      <motion.span
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6 }}
        className="mb-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-accent"
      >
        <motion.span
          initial={{ width: 0 }}
          whileInView={{ width: 32 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: EASE }}
          className="h-px bg-accent"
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
export function Magnetic({ children, className = '', ...props }) {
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
export function Counter({ n, pre, suf }) {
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
