/* Portada de proyecto armada con pantallas reales del producto.
   Tres tipos: 'moviles' (tres teléfonos en abanico), 'web' (ventana de navegador
   con un teléfono encima) e 'imagen' (una lámina ya compuesta).
   Es decorativa: el nombre del proyecto lo da el enlace. */

function Telefono({ src, marco = true, className = '' }) {
  return (
    <div
      className={`overflow-hidden ${marco ? 'rounded-[18px] bg-white ring-[5px] ring-[#0B0E14] shadow-[0_24px_48px_-20px_rgba(0,0,0,0.65)] sm:rounded-[22px]' : 'drop-shadow-[0_24px_30px_rgba(0,0,0,0.35)]'} ${className}`}
    >
      <img src={src} alt="" loading="lazy" decoding="async" className={`block w-full ${marco ? 'aspect-[9/19] object-cover object-top' : 'h-auto'}`} />
    </div>
  );
}

export default function Escena({ visual, tamano = 'normal' }) {
  const grande = tamano === 'grande';

  if (visual.tipo === 'imagen') {
    return (
      <div className="relative h-full w-full overflow-hidden" style={{ background: visual.fondo }}>
        <img src={visual.src} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.04]" />
      </div>
    );
  }

  if (visual.tipo === 'web') {
    return (
      <div className="relative h-full w-full overflow-hidden" style={{ background: visual.fondo }}>
        <div className="absolute left-[10%] right-[-6%] top-[12%] overflow-hidden rounded-t-xl bg-white shadow-[0_30px_60px_-24px_rgba(0,0,0,0.6)] transition-transform duration-500 ease-out-expo group-hover:-translate-y-1.5">
          <div className="flex h-5 items-center gap-1.5 border-b border-black/10 bg-[#F3F4F6] px-3" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-[#FF5F57]" /><span className="h-2 w-2 rounded-full bg-[#FEBC2E]" /><span className="h-2 w-2 rounded-full bg-[#28C840]" />
          </div>
          <img src={visual.web} alt="" loading="lazy" decoding="async" className="block aspect-[16/10] w-full object-cover object-top" />
        </div>
        {visual.movil && (
          <div className={`absolute bottom-[-18%] left-[5%] transition-transform duration-500 ease-out-expo group-hover:-translate-y-2 ${grande ? 'w-[22%]' : 'w-[24%]'}`}>
            <Telefono src={visual.movil} />
          </div>
        )}
      </div>
    );
  }

  // Tres teléfonos en abanico: el central adelante; al pasar el cursor se abren levemente.
  const [a, b, c] = visual.pantallas;
  const marco = visual.marco !== false;
  return (
    <div className="relative h-full w-full overflow-hidden" style={{ background: visual.fondo }}>
      <div className="absolute inset-x-0 bottom-[-14%] top-[12%] flex items-start justify-center">
        <div className={`relative ${grande ? 'w-[26%]' : 'w-[29%]'}`}>
          <Telefono src={a} marco={marco} className="absolute right-[78%] top-[12%] w-full origin-bottom-right -rotate-[7deg] opacity-95 transition-transform duration-500 ease-out-expo group-hover:-translate-x-2 group-hover:-rotate-[9deg]" />
          <Telefono src={c} marco={marco} className="absolute left-[78%] top-[12%] w-full origin-bottom-left rotate-[7deg] opacity-95 transition-transform duration-500 ease-out-expo group-hover:translate-x-2 group-hover:rotate-[9deg]" />
          <Telefono src={b} marco={marco} className="relative w-full transition-transform duration-500 ease-out-expo group-hover:-translate-y-2" />
        </div>
      </div>
    </div>
  );
}
