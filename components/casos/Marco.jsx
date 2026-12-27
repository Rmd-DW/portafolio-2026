import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import Volver from './Volver';

/* Encabezado y cierre comunes. El contenido de cada caso es propio. */
export function Barra({ sitio, textoSitio = 'Ver sitio publicado', prototipo }) {
  const enlace = sitio || prototipo;
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#080B10]/95 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between px-6">
        <Link href="/" aria-label="Roberto Munizaga, ir al inicio" className="grid h-10 w-10 place-items-center rounded-xl border border-[#1F2A3D] bg-[#0E1624] p-1.5">
          <img src="/logo.svg" alt="" className="h-full w-full object-contain" />
        </Link>
        <nav className="flex items-center gap-6 text-sm font-semibold text-white">
          {enlace && <a href={enlace} target="_blank" rel="noopener noreferrer" className="hidden items-center gap-1.5 hover:underline sm:inline-flex">
            {sitio ? textoSitio : 'Abrir prototipo'} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>}
          <Volver />
        </nav>
      </div>
    </header>
  );
}

export function Siguiente({ next }) {
  return (
    <footer className="bg-[#080B10] text-white">
      <Link href={`/proyecto/${next.slug}`} className="group mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-16 md:py-24">
        <span>
          <span className="block text-sm text-[#94A3B8]">Siguiente proyecto</span>
          <span className="mt-2 block font-display text-3xl font-bold md:text-5xl">{next.title}</span>
          <span className="mt-3 block text-[16px] text-[#CBD5E1]">{next.subtitle}</span>
        </span>
        <ArrowRight className="h-10 w-10 shrink-0 text-accent transition-transform group-hover:translate-x-2" aria-hidden="true" />
      </Link>
      <div className="mx-auto max-w-6xl border-t border-white/10 px-6 py-8 text-xs text-[#94A3B8]">© 2026 Roberto Munizaga</div>
    </footer>
  );
}
