'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { EASE, ROTA } from './datos';

export function Rotador() {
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
          className="col-start-1 row-start-1 whitespace-nowrap text-accent"
        >
          {ROTA[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/* Composición abstracta del hero: un núcleo de luz, órbitas y las formas básicas del diseño
   (curva Bézier, cuadrado, triángulo, círculo) flotando en capas que reaccionan al mouse. */
/* Desplazamiento de una capa según el mouse: más profundidad, más movimiento. */
function useCapa(sx, sy, d) {
  return { x: useTransform(sx, (v) => v * d), y: useTransform(sy, (v) => v * d) };
}

export function Concepto() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 16 });
  const sy = useSpring(my, { stiffness: 60, damping: 16 });
  const c1 = useCapa(sx, sy, 12), c2 = useCapa(sx, sy, 26), c3 = useCapa(sx, sy, 44), c4 = useCapa(sx, sy, -18);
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
          className="h-full w-full bg-gradient-to-br from-accent/35 via-[#5B6CFF]/25 to-[#B05BFF]/30 blur-3xl"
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
          <motion.div animate={{ rotate: 360 }} transition={{ duration: 24, repeat: Infinity, ease: 'linear' }} className="h-12 w-12 rounded-xl border-2 border-accent/70 sm:h-14 sm:w-14" />
        </motion.div>
        <motion.div {...flota(8, 12, 1)} className="absolute right-[4%] top-[18%]">
          <svg width="52" height="46" viewBox="0 0 52 46"><path d="M26 3 L49 43 L3 43 Z" fill="none" stroke="#B9A6FF" strokeWidth="2" strokeLinejoin="round" /></svg>
        </motion.div>
        <motion.div {...flota(6, 10, 0.5)} className="absolute bottom-[10%] left-[16%] h-9 w-9 rounded-full bg-gradient-to-br from-accent to-[#5B6CFF] shadow-[0_0_24px_rgba(46,230,255,0.6)]" />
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
