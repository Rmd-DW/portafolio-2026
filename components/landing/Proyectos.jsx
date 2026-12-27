'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS_DATA, FILTROS } from '@/app/proyecto/data';
import Escena from './Escena';
import { OrbitaMarca, nombrar } from './Orbita';
import { EASE, DUR } from './datos';

/* Se guarda fuera del componente para que el filtro siga puesto al volver desde un caso. */
let filtroGuardado = 'todos';

const Academico = () => (
  <span className="absolute left-3 top-3 z-10 rounded-full bg-[#080B11]/85 px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-t1 backdrop-blur-sm">
    Proyecto académico
  </span>
);

const Cta = ({ grande }) => (
  <span className={`mt-auto inline-flex items-center gap-2 pt-6 font-semibold text-t1 ${grande ? 'text-base' : 'text-[15px]'}`}>
    <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-350 ease-out-expo group-hover:bg-[length:100%_1px]">
      Ver caso de estudio
    </span>
    <ArrowUpRight className="h-4 w-4 text-accent transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
  </span>
);

/* Rol + dimensiones del sistema orbital que toca el proyecto. */
const Rol = ({ p }) => (
  <dl className="mt-5 flex items-start justify-between gap-4 border-t border-line pt-4 text-sm">
    <div>
      <dt className="etiqueta !text-[11px]">Mi rol</dt>
      <dd className="mt-1.5 text-t1">{p.rol}</dd>
    </div>
    <div className="shrink-0">
      <dt className="sr-only">Dimensiones</dt>
      <dd className="flex items-center gap-2" title={nombrar(p.dimensiones)}>
        <span className="sr-only">{nombrar(p.dimensiones)}</span>
        <OrbitaMarca activas={p.dimensiones} size={26} />
      </dd>
    </div>
  </dl>
);

/* Formato horizontal: el destacado y cualquier proyecto que quede solo en su fila. */
function Horizontal({ p, grande }) {
  return (
    <Link href={`/proyecto/${p.slug}`} className="group grid gap-6 rounded-[28px] focus-visible:outline-offset-8 lg:grid-cols-12 lg:items-center lg:gap-12">
      <div className={`relative overflow-hidden rounded-[22px] border border-line lg:col-span-7 ${grande ? 'aspect-[16/11]' : 'aspect-[16/10]'}`}>
        {p.tipos.includes('academico') && <Academico />}
        <Escena visual={p.visual} tamano={grande ? 'grande' : 'normal'} />
      </div>
      <div className="flex flex-col lg:col-span-5">
        <p className="etiqueta">{p.categoria}</p>
        <h3 className={`mt-3 font-display font-extrabold tracking-tight text-t1 transition-colors duration-200 group-hover:text-accent ${grande ? 'text-d-h2' : 'text-d-h3'}`}>{p.title}</h3>
        <p className="mt-4 text-b-lg text-t2 [text-wrap:pretty]">{p.description}</p>
        <Rol p={p} />
        <Cta grande={grande} />
      </div>
    </Link>
  );
}

/* Formato vertical: secundarios (con descripción) y compactos (sin ella). */
function Vertical({ p, compacto }) {
  return (
    <Link href={`/proyecto/${p.slug}`} className="group flex h-full flex-col rounded-[24px] focus-visible:outline-offset-8">
      <div className={`relative overflow-hidden rounded-[20px] border border-line ${compacto ? 'aspect-[4/3]' : 'aspect-[16/11]'}`}>
        {p.tipos.includes('academico') && <Academico />}
        <Escena visual={p.visual} />
      </div>
      <div className="flex flex-grow flex-col pt-5">
        <p className="etiqueta">{p.categoria}</p>
        <h3 className={`mt-2 font-display font-bold tracking-tight text-t1 transition-colors duration-200 group-hover:text-accent ${compacto ? 'text-2xl' : 'text-d-h3'}`}>{p.title}</h3>
        <p className={`mt-3 text-t2 [text-wrap:pretty] ${compacto ? 'text-[15px] leading-relaxed' : 'text-base leading-relaxed'}`}>{compacto ? p.subtitle : p.description}</p>
        <Rol p={p} />
        <Cta />
      </div>
    </Link>
  );
}

const aparecer = (i = 0) => ({
  layout: true,
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  exit: { opacity: 0, transition: { duration: DUR.micro } },
  viewport: { once: true, margin: '-40px' },
  transition: { duration: DUR.revelar, delay: i * 0.06, ease: EASE, layout: { duration: DUR.transicion, ease: EASE } },
});

/* Jerarquía editorial: un destacado, dos secundarios y una grilla que siempre cierra la fila. */
export default function Proyectos() {
  const [filtro, setFiltro] = useState(filtroGuardado);
  const elegir = (id) => { filtroGuardado = id; setFiltro(id); };
  const deTipo = (id) => PROJECTS_DATA.filter((p) => id === 'todos' || p.tipos.includes(id));
  const visibles = deTipo(filtro);
  const [destacado, ...otros] = visibles;
  const secundarios = otros.slice(0, 2);
  const resto = otros.slice(2);
  const colsResto = { 2: 'sm:grid-cols-2', 3: 'sm:grid-cols-2 lg:grid-cols-3', 4: 'sm:grid-cols-2 lg:grid-cols-4' }[resto.length] || 'sm:grid-cols-2 lg:grid-cols-3';

  return (
    <>
      <div role="group" aria-label="Filtrar proyectos" className="mb-12 flex flex-wrap gap-2 md:mb-16">
        {FILTROS.map(([id, nombre]) => {
          const activo = filtro === id;
          return (
            <button
              key={id}
              type="button"
              aria-pressed={activo}
              onClick={() => elegir(id)}
              className={`relative inline-flex h-11 items-center gap-2.5 rounded-full border px-5 text-sm font-medium transition-colors duration-200 active:scale-[0.97] ${activo ? 'border-transparent text-fondo' : 'border-line text-t2 hover:border-line-strong hover:text-t1'}`}
            >
              {activo && <motion.span layoutId="filtro-activo" className="absolute -inset-px rounded-full bg-accent" transition={{ type: 'spring', stiffness: 420, damping: 36 }} aria-hidden="true" />}
              <span className="relative">{nombre}</span>
              <span className={`relative font-mono text-xs tabular-nums ${activo ? 'text-fondo/75' : 'text-t3'}`} aria-hidden="true">{deTipo(id).length}</span>
            </button>
          );
        })}
      </div>
      <p className="sr-only" role="status">{`${visibles.length} proyectos`}</p>

      <ul className="space-y-16 md:space-y-24">
        <AnimatePresence mode="popLayout" initial={false}>
          {destacado && (
            <motion.li key={destacado.id} {...aparecer()}>
              <Horizontal p={destacado} grande />
            </motion.li>
          )}

          {secundarios.length === 1 && (
            <motion.li key={secundarios[0].id} {...aparecer()}>
              <Horizontal p={secundarios[0]} />
            </motion.li>
          )}
          {secundarios.length === 2 && (
            <motion.li key={`sec-${secundarios.map((p) => p.id).join()}`} {...aparecer()}>
              <ul className="grid gap-12 md:grid-cols-2 md:gap-8 lg:gap-10">
                {secundarios.map((p) => <li key={p.id}><Vertical p={p} /></li>)}
              </ul>
            </motion.li>
          )}

          {resto.length === 1 && (
            <motion.li key={resto[0].id} {...aparecer()}>
              <Horizontal p={resto[0]} />
            </motion.li>
          )}
          {resto.length > 1 && (
            <motion.li key={`resto-${resto.map((p) => p.id).join()}`} {...aparecer()}>
              <ul className={`grid gap-12 sm:gap-8 ${colsResto}`}>
                {resto.map((p) => <li key={p.id}><Vertical p={p} compacto /></li>)}
              </ul>
            </motion.li>
          )}
        </AnimatePresence>
      </ul>
    </>
  );
}
