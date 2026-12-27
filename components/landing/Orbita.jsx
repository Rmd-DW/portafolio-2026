'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

/* ============================================================
   SISTEMA ORBITAL: el elemento propio de la marca.
   Un núcleo (el propósito: simplificar lo complejo para las personas)
   y tres dimensiones que orbitan a su alrededor: diseño, tecnología y educación.
   La misma geometría se usa en grande (hero) y en pequeño (marca de cada sección).
   ============================================================ */

export const DIMENSIONES = [
  { id: 'diseno', nombre: 'Diseño', color: '#32DDF5', phi: 42, fase: 0.0, vel: 0.11 },
  { id: 'tecnologia', nombre: 'Tecnología', color: '#897AFF', phi: -18, fase: 0.35, vel: 0.085 },
  { id: 'educacion', nombre: 'Educación', color: '#FFB65C', phi: 102, fase: 0.7, vel: 0.07 },
];
export const DIM = Object.fromEntries(DIMENSIONES.map((d) => [d.id, d]));
export const PROPOSITO = 'Simplificar lo complejo para las personas.';

const C = 300; // centro del lienzo 600 × 600
const RX = 250;
const RY = 86;

/* Punto de una elipse girada en phi grados, en el ángulo t (radianes). */
function punto(t, phi, rx = RX, ry = RY, c = C) {
  const p = (phi * Math.PI) / 180;
  const x = rx * Math.cos(t);
  const y = ry * Math.sin(t);
  return { x: c + x * Math.cos(p) - y * Math.sin(p), y: c + x * Math.sin(p) + y * Math.cos(p) };
}

/* Nombra las dimensiones activas: «Diseño y Tecnología». */
export const nombrar = (ids) => {
  const n = ids.map((id) => DIM[id].nombre);
  return n.length > 1 ? `${n.slice(0, -1).join(', ')} y ${n.at(-1)}` : n[0] || '';
};

/* ------------------------------------------------------------
   Marca pequeña: el mismo sistema, estático. Las órbitas activas se encienden.
   ------------------------------------------------------------ */
export function OrbitaMarca({ activas = DIMENSIONES.map((d) => d.id), size = 36, nucleo = false, className = '' }) {
  return (
    <svg viewBox="0 0 600 600" width={size} height={size} aria-hidden="true" className={`shrink-0 overflow-visible ${className}`}>
      {DIMENSIONES.map((d) => {
        const on = activas.includes(d.id);
        const p = punto(Math.PI * (0.25 + d.fase), d.phi);
        return (
          <g key={d.id}>
            <ellipse cx={C} cy={C} rx={RX} ry={RY} transform={`rotate(${d.phi} ${C} ${C})`} fill="none" stroke={on ? d.color : '#3A4658'} strokeWidth={on ? 34 : 22} opacity={on ? 1 : 0.9} />
            {on && <circle cx={p.x} cy={p.y} r={46} fill={d.color} />}
          </g>
        );
      })}
      <circle cx={C} cy={C} r={70} fill={nucleo ? '#F5F7FA' : '#A6B1C2'} />
    </svg>
  );
}

/* Leyenda junto a la marca: puntos de color + nombres. */
export function Dimensiones({ activas, className = '' }) {
  return (
    <span className={`inline-flex flex-wrap items-center gap-x-3 gap-y-1 ${className}`}>
      {activas.map((id) => (
        <span key={id} className="inline-flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full" style={{ background: DIM[id].color }} aria-hidden="true" />
          {DIM[id].nombre}
        </span>
      ))}
    </span>
  );
}

/* ------------------------------------------------------------
   Sistema grande del hero: órbitas inclinadas, cada dimensión con su satélite
   recorriendo la órbita, y el núcleo con el propósito. Reacciona levemente al cursor.
   ------------------------------------------------------------ */
function Satelite({ d, t }) {
  const p = punto(t * d.vel * Math.PI * 2 + d.fase * Math.PI * 2, d.phi);
  // Detrás del núcleo (mitad superior de su órbita) se ve más pequeño y tenue: sugiere profundidad.
  const ang = t * d.vel * Math.PI * 2 + d.fase * Math.PI * 2;
  const frente = Math.sin(ang) > 0;
  return (
    <g style={{ opacity: frente ? 1 : 0.55 }}>
      <circle cx={p.x} cy={p.y} r={frente ? 16 : 11} fill={d.color} opacity={0.18} />
      <circle cx={p.x} cy={p.y} r={frente ? 7 : 5} fill={d.color} />
    </g>
  );
}

/* Etiquetas fijas en el extremo de cada órbita, para que siempre se lean. */
const ETIQUETAS = {
  diseno: { t: Math.PI, dx: -8, dy: -22, anchor: 'middle' },
  tecnologia: { t: 0, dx: 14, dy: -14, anchor: 'start' },
  educacion: { t: 0, dx: 0, dy: 40, anchor: 'middle' },
};

export function SistemaOrbital() {
  const [t, setT] = useState(0);
  const [quieto, setQuieto] = useState(false);
  const ref = useRef(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 16 });
  const sy = useSpring(my, { stiffness: 60, damping: 16 });
  const lejos = { x: useTransform(sx, (v) => v * 10), y: useTransform(sy, (v) => v * 10) };

  // Reloj de las órbitas: se detiene con "reducir movimiento", fuera de pantalla o con la pestaña oculta.
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setQuieto(reduce);
    if (reduce) return;
    let raf;
    let visible = true;
    let inicio = performance.now();
    let acumulado = 0;
    const tick = (ahora) => {
      setT(acumulado + (ahora - inicio) / 1000);
      raf = requestAnimationFrame(tick);
    };
    const correr = () => {
      cancelAnimationFrame(raf);
      if (visible && !document.hidden) { inicio = performance.now(); raf = requestAnimationFrame(tick); }
    };
    const pausar = () => { acumulado += (performance.now() - inicio) / 1000; cancelAnimationFrame(raf); };
    const io = new IntersectionObserver(([e]) => { const antes = visible; visible = e.isIntersecting; if (antes && !visible) pausar(); else correr(); });
    if (ref.current) io.observe(ref.current);
    const vis = () => (document.hidden ? pausar() : correr());
    document.addEventListener('visibilitychange', vis);
    correr();
    return () => { cancelAnimationFrame(raf); io.disconnect(); document.removeEventListener('visibilitychange', vis); };
  }, []);

  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const leave = () => { mx.set(0); my.set(0); };
  const tiempo = quieto ? 1.2 : t;

  return (
    <figure ref={ref} onMouseMove={move} onMouseLeave={leave} className="relative mx-auto aspect-square w-full max-w-[340px] select-none sm:max-w-[460px] lg:max-w-[600px]">
      <figcaption className="sr-only">
        Sistema orbital de la marca: diseño, tecnología y educación orbitan alrededor de un mismo propósito, {PROPOSITO.toLowerCase()}
      </figcaption>

      {/* Resplandor del núcleo */}
      <motion.div style={lejos} className="absolute inset-[30%] rounded-full bg-accent/20 blur-3xl" aria-hidden="true" />

      <motion.svg style={lejos} viewBox="-40 -40 680 680" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
        <defs>
          <radialGradient id="nucleo" cx="38%" cy="32%" r="75%">
            <stop offset="0" stopColor="#F5F7FA" stopOpacity="0.55" />
            <stop offset="0.45" stopColor="#32DDF5" stopOpacity="0.18" />
            <stop offset="1" stopColor="#080B11" stopOpacity="0.9" />
          </radialGradient>
          <pattern id="reticula" width="14" height="14" patternUnits="userSpaceOnUse">
            <path d="M14 0H0V14" fill="none" stroke="#F5F7FA" strokeOpacity="0.12" strokeWidth="1" />
          </pattern>
          <clipPath id="recorte-nucleo"><circle cx={C} cy={C} r="78" /></clipPath>
        </defs>

        {/* Órbitas: trazo tenue y un tramo de color que indica la dimensión */}
        {DIMENSIONES.map((d) => (
          <g key={d.id} transform={`rotate(${d.phi} ${C} ${C})`}>
            <ellipse cx={C} cy={C} rx={RX} ry={RY} fill="none" stroke={d.color} strokeOpacity="0.3" strokeWidth="1.2" strokeDasharray={d.id === 'tecnologia' ? '2 7' : undefined} />
            <ellipse cx={C} cy={C} rx={RX} ry={RY} fill="none" stroke={d.color} strokeOpacity="0.55" strokeWidth="1.6" strokeDasharray="90 1000" strokeDashoffset={-((tiempo * d.vel * 1100) % 1100)} strokeLinecap="round" />
          </g>
        ))}

        {/* Núcleo: el propósito */}
        <circle cx={C} cy={C} r="78" fill="url(#nucleo)" stroke="#F5F7FA" strokeOpacity="0.25" />
        <circle cx={C} cy={C} r="78" fill="url(#reticula)" clipPath="url(#recorte-nucleo)" opacity="0.6" />

        {DIMENSIONES.map((d) => <Satelite key={d.id} d={d} t={tiempo} />)}

        {/* Nombres de cada dimensión */}
        {DIMENSIONES.map((d) => {
          const e = ETIQUETAS[d.id];
          const p = punto(e.t, d.phi);
          return (
            <g key={d.id}>
              <circle cx={p.x} cy={p.y} r="3.5" fill={d.color} />
              <text x={p.x + e.dx} y={p.y + e.dy} textAnchor={e.anchor} className="font-mono" fontSize="17" letterSpacing="2.5" fill="#F5F7FA">
                {d.nombre.toUpperCase()}
              </text>
            </g>
          );
        })}
      </motion.svg>

      {/* Texto del núcleo en HTML, para que se lea nítido y escale con la tipografía */}
      <motion.div style={lejos} className="pointer-events-none absolute inset-0 grid place-items-center" aria-hidden="true">
        <span className="text-center font-mono text-[10px] uppercase leading-tight tracking-[0.16em] text-t1 sm:text-[11px]">
          Personas
        </span>
      </motion.div>
    </figure>
  );
}
