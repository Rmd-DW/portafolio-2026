'use client';

import { useEffect, useRef, useState } from 'react';
import { Maximize2, X, ZoomIn } from 'lucide-react';

/* Imagen que se amplía a pantalla completa. Las láminas de proceso traen texto pequeño.
   Si la captura es más larga que su marco, se desvanece abajo y avisa que se puede ver completa. */
export default function Zoom({ src, alt, className = '', imgClassName = '' }) {
  const [open, setOpen] = useState(false);
  const [larga, setLarga] = useState(false);
  const [ancho, setAncho] = useState(0);
  const ref = useRef(null);
  const marco = useRef(null);
  const img = useRef(null);

  useEffect(() => {
    if (open && ref.current && !ref.current.open) ref.current.showModal();
  }, [open]);

  useEffect(() => {
    const medir = () => {
      if (!marco.current || !img.current) return;
      setLarga(img.current.offsetHeight > marco.current.clientHeight + 12);
      if (img.current.naturalWidth) setAncho(img.current.naturalWidth);
    };
    const ro = new ResizeObserver(medir);
    ro.observe(marco.current);
    ro.observe(img.current);
    return () => ro.disconnect();
  }, []);

  return (
    <>
      <button
        ref={marco}
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`Ampliar imagen: ${alt}`}
        className={`group relative flex w-full flex-col justify-start cursor-zoom-in overflow-hidden ${className}`}
      >
        <img ref={img} src={src} alt={alt} loading="lazy" className={`block w-full h-auto shrink-0 ${imgClassName}`} />
        {larga ? (
          <span className="absolute inset-x-0 bottom-0 flex h-40 items-end justify-center bg-gradient-to-t from-white via-white/85 to-transparent pb-5">
            <span className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[#0B1220] px-4 py-2 text-[13px] font-semibold text-white shadow-lg transition-transform duration-300 group-hover:-translate-y-1">
              <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" /> Ver completa
            </span>
          </span>
        ) : (
          <span className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-black/70 text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
            <ZoomIn className="h-4 w-4" aria-hidden="true" />
          </span>
        )}
      </button>
      {open && (
        <dialog
          ref={ref}
          aria-label={alt}
          onClose={() => setOpen(false)}
          onClick={(e) => e.target === e.currentTarget && ref.current.close()}
          className="m-0 h-screen max-h-none w-screen max-w-none overflow-auto bg-black/90 p-4 sm:p-10"
        >
          <button
            type="button"
            onClick={() => ref.current.close()}
            aria-label="Cerrar"
            className="fixed right-4 top-4 z-10 grid h-11 w-11 place-items-center rounded-full bg-white text-black"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
          <img src={src} alt={alt} className="mx-auto h-auto w-full rounded-lg bg-white"
            /* Nunca se muestra más grande que su tamaño real, para que no se pixele. */
            style={ancho ? { maxWidth: Math.min(ancho, ancho < 600 ? 460 : 1700), minWidth: ancho < 600 ? undefined : Math.min(ancho, 900) } : undefined} />
        </dialog>
      )}
    </>
  );
}
