'use client';

import { useEffect, useState } from 'react';
import { RotateCcw, RotateCw } from 'lucide-react';

const CAPAS = [
  ['huesos', 'Huesos'],
  ['musculos', 'Músculos'],
  ['planos', 'Planos'],
];
const VISTAS = ['Anterior', 'Tres cuartos', 'Perfil', 'Tres cuartos posterior', 'Posterior', 'Tres cuartos posterior', 'Perfil', 'Tres cuartos'];
const ruta = (capa, v) => `/casos/anato/atlas/${capa}-${v * 45}.webp`;

/* Visor del Atlas con las pantallas reales del prototipo: tres capas y ocho vistas, cada 45°. */
export default function AtlasDemo() {
  const [capa, setCapa] = useState('huesos');
  const [v, setV] = useState(0);
  const girar = (d) => setV((x) => (x + d + 8) % 8);

  // Precarga las vistas vecinas para que el giro no parpadee.
  useEffect(() => {
    [ruta(capa, (v + 1) % 8), ruta(capa, (v + 7) % 8), ...CAPAS.map(([c]) => ruta(c, v))].forEach((src) => { new Image().src = src; });
  }, [capa, v]);

  const boton = 'grid h-14 w-14 shrink-0 place-items-center rounded-full bg-white text-[#5034B8] shadow-lg transition hover:scale-105 active:scale-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#08C8D6]';

  return (
    <div className="mx-auto w-full max-w-md">
      <div className="mb-6 flex rounded-full bg-white/10 p-1" role="group" aria-label="Capa del atlas">
        {CAPAS.map(([id, nombre]) => (
          <button
            key={id}
            type="button"
            aria-pressed={capa === id}
            onClick={() => setCapa(id)}
            className={`h-11 flex-1 rounded-full text-sm font-semibold transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#08C8D6] ${capa === id ? 'bg-white text-[#5034B8]' : 'text-white hover:bg-white/10'}`}
          >
            {nombre}
          </button>
        ))}
      </div>
      <div className="flex items-center justify-center gap-3 sm:gap-6">
        <button type="button" onClick={() => girar(-1)} aria-label="Girar a la izquierda" className={boton}><RotateCcw className="h-6 w-6" aria-hidden="true" /></button>
        <img src={ruta(capa, v)} width={437} height={924} alt={`Atlas de ANATO, capa ${capa === 'musculos' ? 'músculos' : capa}, vista ${VISTAS[v].toLowerCase()} a ${v * 45} grados`} className="block h-auto w-full min-w-0 max-w-[290px] rounded-[26px]" />
        <button type="button" onClick={() => girar(1)} aria-label="Girar a la derecha" className={boton}><RotateCw className="h-6 w-6" aria-hidden="true" /></button>
      </div>
      <p className="mt-5 text-center text-sm font-semibold text-[#CFC8E8]" aria-live="polite">{VISTAS[v]} · {v * 45}°</p>
    </div>
  );
}
