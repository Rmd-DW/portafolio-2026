import { ArrowUpRight } from 'lucide-react';
import Zoom from './Zoom';
import Demo from './Demo';

const D = '/casos/ion-chile';
const SITIO = 'https://www.ionchile.cl/';
const VerSitio = ({ className }) => (
  <a href={SITIO} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-2 rounded-md px-6 py-3.5 text-[16px] font-bold transition-colors ${className}`}>
    Visitar ionchile.cl <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
  </a>
);
const COLORES = [
  ['#000000', 'Negro'], ['#212429', 'Grafito'], ['#6C757E', 'Acero'], ['#D8394D', 'Rojo ION'],
  ['#FFFFFF', 'Blanco'], ['#F8F9FB', 'Niebla'], ['#F6F0F0', 'Hueso'], ['#D7D7D7', 'Gris claro'],
];

/* ION Chile: el sitio funcionando es el protagonista. */
export default function IonChile() {
  return (
    <main className="caso bg-[#0B0B0C] text-white">
      <section className="mx-auto max-w-6xl px-6 pb-14 pt-16 md:pt-24">
        <h1 className="font-display text-5xl font-extrabold tracking-tight md:text-7xl">ION<span className="text-[#F0566A]"> Chile</span></h1>
        <div className="mt-8 grid gap-8 md:grid-cols-[1.4fr_1fr]">
          <p className="text-xl leading-relaxed text-[#E7E7E9] md:text-2xl">
            Diseño de marca y desarrollo de la landing page corporativa de una empresa que representa marcas de la industria de defensa en Chile.
            <span className="mt-8 block"><VerSitio className="bg-[#D8394D] text-white hover:bg-[#BD2B3E]" /></span>
          </p>
          <dl className="space-y-3 border-l-2 border-[#D8394D] pl-6 text-sm">
            <div><dt className="text-[#A9ABB0]">Mi trabajo</dt><dd className="font-semibold">Identidad visual, layout y front-end</dd></div>
            <div><dt className="text-[#A9ABB0]">Tecnologías</dt><dd className="font-semibold">HTML, CSS, JavaScript y Bootstrap</dd></div>
          </dl>
        </div>
      </section>

      <Demo src={`${D}/demo-1.mp4`} label="Recorrido por la portada del sitio de ION Chile" />

      <section className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <h2 className="max-w-2xl text-3xl font-bold leading-tight md:text-4xl">Primero la estructura, después la imagen</h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-[#C9CACE]">
          Partí por la semántica: qué es encabezado, qué es contenido y en qué orden se lee. Sobre ese esquema se construyó la versión final.
        </p>
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          <figure>
            <div className="h-[640px] overflow-hidden rounded-lg bg-white p-4"><Zoom src={`${D}/semantica.webp`} alt="Esquema semántico de la landing: header, main y footer" imgClassName="!h-[608px] object-contain" /></div>
            <figcaption className="mt-3 text-sm text-[#A9ABB0]">Esquema semántico de la página</figcaption>
          </figure>
          <figure>
            <div tabIndex={0} role="region" aria-label="Landing completa, desplázate para recorrerla" className="h-[640px] overflow-y-auto rounded-lg bg-white">
              <img src={`${D}/landing-completa.webp`} alt="Landing page completa de ION Chile en alta fidelidad" loading="lazy" className="block w-full" />
            </div>
            <figcaption className="mt-3 text-sm text-[#A9ABB0]">Resultado final. Desplázate dentro del marco para recorrerlo</figcaption>
          </figure>
        </div>
      </section>

      <section className="bg-[#D8394D]">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-16 md:grid-cols-2 md:py-20">
          <h2 className="text-3xl font-bold leading-tight md:text-4xl">Catálogo visual para recorrer marcas y productos</h2>
          <Demo src={`${D}/demo-2.mp4`} label="Navegación por las líneas de productos" className="rounded-lg" />
        </div>
      </section>

      <section className="bg-[#ECECEC] text-[#151517]">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <h2 className="text-3xl font-bold md:text-4xl">Guía de estilos</h2>
          <div className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-black/15 bg-black/15 sm:grid-cols-4">
            {COLORES.map(([hex, n], i) => (
              <div key={hex} style={{ background: hex }} className={`flex h-32 flex-col justify-end p-4 text-sm ${i < 4 ? 'text-white' : 'text-[#151517]'}`}>
                <span className="font-bold">{n}</span><span>{hex}</span>
              </div>
            ))}
          </div>
          <div className="mt-12 grid items-center gap-10 md:grid-cols-[1fr_1.3fr]">
            <div>
              <div className="text-5xl font-extrabold leading-none md:text-6xl">Montserrat</div>
              <p className="mt-5 text-lg leading-relaxed">Título 48 px, subtítulo 32 px, encabezados 28 y 24 px, y cuerpo 16 px.</p>
            </div>
            <div className="rounded-lg bg-white"><img src={`${D}/portada.webp`} alt="Logotipo de ION Chile Defensa" loading="lazy" className="w-full rounded-lg" /></div>
          </div>
          <h3 className="mt-20 text-2xl font-bold">Componentes</h3>
          <p className="mt-3 max-w-2xl text-lg">Navegación, banners, pestañas, galería desplazable, ventanas de imagen y formulario de contacto.</p>
          <Zoom src={`${D}/componentes.webp`} alt="Biblioteca de componentes de ION Chile" className="mt-8 rounded-lg" />
        </div>
      </section>

      <section className="bg-white text-[#151517]">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-20 md:grid-cols-[1fr_1.5fr] md:py-28">
          <div>
            <h2 className="text-3xl font-bold leading-tight md:text-4xl">Una misma interfaz en cada pantalla</h2>
            <p className="mt-4 text-lg leading-relaxed">Responsive en escritorio, notebook, tablet y teléfono, alineada con lo que la empresa necesita comunicar. El sitio está publicado y funcionando.</p>
            <VerSitio className="mt-8 bg-[#151517] text-white hover:bg-[#D8394D]" />
          </div>
          <Zoom src={`${D}/dispositivos.webp`} alt="Sitio de ION Chile en iMac, notebook, tablet y teléfono" />
        </div>
      </section>
      <Demo src={`${D}/demo-3.mp4`} label="Recorrido completo por el sitio de ION Chile" />
    </main>
  );
}
