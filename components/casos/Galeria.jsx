'use client';

import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Zoom from './Zoom';

/* Tira compacta de fotos con desplazador: flechas, barra que se arrastra y deslizamiento táctil.
   Cada foto: { src, alt, cap, r }, donde r es ancho / alto. Se amplía al tocarla. */
export default function Galeria({ fotos, etiqueta }) {
  const tira = useRef(null);
  const [pos, setPos] = useState(0);
  const [hay, setHay] = useState(true);

  const medir = () => {
    const t = tira.current;
    if (!t) return;
    const max = t.scrollWidth - t.clientWidth;
    setHay(max > 4);
    setPos(max > 4 ? Math.round((t.scrollLeft / max) * 100) : 0);
  };
  useEffect(() => {
    medir();
    const ro = new ResizeObserver(medir);
    ro.observe(tira.current);
    return () => ro.disconnect();
  }, []);

  const mover = (d) => tira.current.scrollBy({ left: d * tira.current.clientWidth * 0.75, behavior: 'smooth' });
  const arrastrar = (e) => {
    const t = tira.current;
    t.scrollLeft = (Number(e.target.value) / 100) * (t.scrollWidth - t.clientWidth);
  };
  const flecha = 'grid h-11 w-11 shrink-0 place-items-center rounded-full border border-[#CFC8E8] bg-white text-[#5034B8] transition hover:bg-[#F0EBFF] disabled:opacity-40';

  return (
    <div role="group" aria-label={etiqueta} className="mt-6">
      <ul ref={tira} onScroll={medir} className="flex gap-4 overflow-x-auto [--alto:190px] [scrollbar-width:none] md:[--alto:240px] [&::-webkit-scrollbar]:hidden">
        {fotos.map(({ src, alt, cap, r }) => (
          <li key={src} className="shrink-0" style={{ width: `calc(var(--alto) * ${r})` }}>
            <div style={{ aspectRatio: r }}><Zoom src={src} alt={alt} className="h-full rounded-2xl" imgClassName="!h-full object-cover" /></div>
            <p className="mt-2 text-sm leading-snug text-[#52607C]">{cap}</p>
          </li>
        ))}
      </ul>
      {hay && (
        <div className="mt-4 flex items-center gap-4">
          <button type="button" onClick={() => mover(-1)} disabled={pos <= 0} aria-label="Fotos anteriores" className={flecha}><ChevronLeft className="h-5 w-5" aria-hidden="true" /></button>
          <input type="range" min="0" max="100" value={pos} onChange={arrastrar} aria-label={`Desplazar: ${etiqueta}`} className="h-11 min-w-0 flex-1 cursor-pointer accent-[#7352F6]" />
          <button type="button" onClick={() => mover(1)} disabled={pos >= 100} aria-label="Fotos siguientes" className={flecha}><ChevronRight className="h-5 w-5" aria-hidden="true" /></button>
        </div>
      )}
    </div>
  );
}
