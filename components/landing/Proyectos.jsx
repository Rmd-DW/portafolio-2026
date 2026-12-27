'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS_DATA, FILTROS } from '@/app/proyecto/data';
import { Reveal } from './Animaciones';
import { EASE } from './datos';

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
      className={`group relative h-full overflow-hidden rounded-3xl border border-[#1F2A3D] bg-[#101722] transition-colors duration-300 hover:border-accent/50 focus-within:border-accent`}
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
            <span className="absolute left-3 top-3 rounded-full border border-accent/50 bg-[#06080C]/85 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-accent">
              Proyecto académico
            </span>
          )}
        </div>
        <div className="flex flex-grow flex-col p-6">
          <h3 className="text-2xl font-extrabold tracking-tight text-white">{project.title}</h3>
          <p className="mt-1 text-sm font-semibold text-accent/90">{project.subtitle}</p>
          <p className="mt-4 flex-grow text-[15px] leading-relaxed text-[#CBD5E1]">{project.description}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span key={tag} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[11px] font-semibold tracking-wide text-[#CBD5E1] transition-colors duration-300 group-hover:border-accent/30 group-hover:text-white">
                {tag}
              </span>
            ))}
          </div>
          <span className="mt-7 inline-flex items-center gap-3 text-sm font-bold text-white">
            <span className="relative">
              Ver caso de estudio
              <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-accent transition-transform duration-500 ease-out group-hover:scale-x-100" />
            </span>
            <span className="grid h-9 w-9 place-items-center rounded-full border border-accent/40 text-accent transition-all duration-300 group-hover:rotate-45 group-hover:border-accent group-hover:bg-accent group-hover:text-[#06080C]">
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
export default function Proyectos() {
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
              className={`relative inline-flex h-11 items-center gap-2 rounded-full border px-5 text-sm font-semibold transition-colors duration-300 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${activo ? 'border-transparent text-[#06080C]' : 'border-white/15 text-[#CBD5E1] hover:border-accent/60 hover:text-white'}`}
            >
              {activo && <motion.span layoutId="filtro-activo" className="absolute -inset-px rounded-full bg-accent" transition={{ type: 'spring', stiffness: 380, damping: 32 }} aria-hidden="true" />}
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
