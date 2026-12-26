import Zoom from './Zoom';

const D = '/casos/cedres';
const SITIO = 'https://cedres.uv.cl/es/';

const PALETA = [
  ['#003058', 'Azul institucional'],
  ['#031C35', 'Azul profundo'],
  ['#2B5FB8', 'Azul acción'],
  ['#99BFF2', 'Celeste'],
  ['#EDF3F8', 'Fondo claro'],
  ['#1A2B3C', 'Texto'],
  ['#5B6B7B', 'Texto secundario'],
  ['#DBE3EB', 'Líneas'],
];

const DECISIONES = [
  ['Cabecera de una fila', 'Barra blanca fija con una línea azul de 4 px, submenús en panel azul y «Contacto» como botón.'],
  ['Pestañas tipo píldora', 'Filtran eventos, publicaciones y notas sin contadores que distraigan.'],
  ['Equipo en pop-up', 'Cada tarjeta abre la biografía, el correo y los perfiles académicos sin salir de la página.'],
  ['Eventos con registro completo', 'Destacados con su afiche y, debajo, el registro de actividades 2022–2026 filtrable por año.'],
];

const OFICIO = [
  ['Joomla + YOOtheme', 'El diseño se llevó al gestor de contenidos de la universidad, con plantillas que el equipo puede seguir editando.'],
  ['Versión en inglés', 'Un script traduce el sitio de español a inglés en el navegador, con un diccionario que crece con cada texto nuevo.'],
  ['Accesibilidad WCAG 2.1 AA', 'Contraste mínimo, foco visible, áreas táctiles de 44 px, un solo H1 y texto alternativo en las imágenes informativas.'],
  ['Responsive', 'Revisado con capturas en 375, 768, 1280 y 1920 px.'],
  ['Formulario sin servidor de correo', 'Mientras TI activa el envío, el formulario abre el correo del visitante con el mensaje listo para CEDRES.'],
];

const Antetitulo = ({ children, claro }) => (
  <p className={`text-[13px] font-semibold uppercase tracking-[0.08em] ${claro ? 'text-[#99BFF2]' : 'text-[#2B5FB8]'}`}>{children}</p>
);
const H2 = ({ children, claro }) => (
  <h2 className={`mt-2 max-w-3xl text-3xl font-bold leading-tight md:text-4xl ${claro ? 'text-white' : 'text-[#003058]'}`}>{children}</h2>
);
const Visitar = ({ className = '' }) => (
  <a href={SITIO} target="_blank" rel="noopener noreferrer"
    className={`inline-flex items-center gap-2 rounded-md bg-white px-5 py-3 text-[15px] font-semibold text-[#003058] transition hover:bg-[#EDF3F8] ${className}`}>
    Visitar cedres.uv.cl <span aria-hidden="true">↗</span>
  </a>
);

/* CEDRES: identidad y sitio institucional, del sistema visual al gestor de contenidos. */
export default function Cedres() {
  return (
    <main className="caso bg-white font-sans text-[#1A2B3C]">
      {/* Hero */}
      <section className="border-t-4 border-[#2B5FB8] bg-[#003058] text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 md:grid-cols-[1fr_1.15fr] md:py-24">
          <div>
            <Antetitulo claro>Universidad de Valparaíso · Facultad de Derecho</Antetitulo>
            <h1 className="mt-3 text-5xl font-bold tracking-tight md:text-6xl">CEDRES UV</h1>
            <p className="mt-6 text-xl leading-relaxed text-[#DCE8F7]">
              Nueva identidad y sitio web del Centro de Derecho, Regulación y Economía Sustentable: investigación rigurosa, diálogo y políticas públicas, por fin fáciles de encontrar.
            </p>
            <dl className="mt-10 grid gap-5 text-sm sm:grid-cols-2">
              <div><dt className="text-[#99BFF2]">Cliente</dt><dd className="mt-1 font-semibold">CEDRES, Universidad de Valparaíso</dd></div>
              <div><dt className="text-[#99BFF2]">Mi rol</dt><dd className="mt-1 font-semibold">Identidad, diseño UX/UI e implementación en Joomla</dd></div>
              <div><dt className="text-[#99BFF2]">Alcance</dt><dd className="mt-1 font-semibold">Logo, lineamientos, prototipo y sitio bilingüe</dd></div>
              <div><dt className="text-[#99BFF2]">Estado</dt><dd className="mt-1 font-semibold">Publicado</dd></div>
            </dl>
            <Visitar className="mt-10" />
          </div>
          <img src={`${D}/tarjeta.webp`} alt="Inicio del nuevo sitio de CEDRES: cabecera con línea azul y hero con el título Derecho, regulación y economía sustentable" className="w-full rounded-xl shadow-2xl shadow-black/30" />
        </div>
      </section>

      {/* Antes */}
      <section className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <Antetitulo>Punto de partida</Antetitulo>
        <H2>El sitio anterior no estaba a la altura del centro</H2>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed">
          La versión previa no cumplía ni en lo estético ni en lo funcional: la investigación, los eventos y el equipo quedaban escondidos, y la imagen no reflejaba el rigor académico de CEDRES.
        </p>
        <div className="mt-12 grid items-start gap-8 md:grid-cols-2">
          <figure>
            <Zoom src={`${D}/antes-sitio.webp`} alt="Captura del sitio anterior de CEDRES" className="max-h-[560px] rounded-xl border border-[#DBE3EB]" imgClassName="object-top" />
            <figcaption className="mt-3 text-sm text-[#5B6B7B]">Sitio anterior</figcaption>
          </figure>
          <figure>
            <Zoom src={`${D}/antes-cedres-uv.webp`} alt="Captura de una versión aún más antigua del sitio CEDRES UV" className="max-h-[560px] rounded-xl border border-[#DBE3EB]" imgClassName="object-top" />
            <figcaption className="mt-3 text-sm text-[#5B6B7B]">Versión más antigua</figcaption>
          </figure>
        </div>
      </section>

      {/* Identidad */}
      <section className="bg-[#031C35] text-white">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <Antetitulo claro>Identidad</Antetitulo>
          <H2 claro>Una marca sobria para un centro de investigación</H2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[#DCE8F7]">
            Renové el logo de CEDRES alrededor de un isologo en forma de C, que funciona solo en pantallas pequeñas y como favicon, y completo desde 960 px.
          </p>
          <div className="mt-12 grid items-center gap-8 lg:grid-cols-[1.5fr_1fr]">
            <Zoom src={`${D}/portada.webp`} alt="Portada del proyecto con el logo de CEDRES UV" className="rounded-xl" />
            <figure>
              <Zoom src={`${D}/logo-exploracion.webp`} alt="Exploración alternativa del logo en dorado y azul marino" className="rounded-xl" />
              <figcaption className="mt-3 text-sm text-[#99BFF2]">Exploración alternativa de color</figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Lineamientos */}
      <section className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <Antetitulo>Lineamientos</Antetitulo>
        <H2>Un sistema para que el sitio siga creciendo ordenado</H2>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed">
          Documenté color, tipografía, componentes, navegación y accesibilidad en Figma, para que cada página nueva respete las mismas reglas.
        </p>
        <ul className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {PALETA.map(([hex, nombre]) => (
            <li key={hex} className="overflow-hidden rounded-lg border border-[#DBE3EB]">
              <span className="block h-20" style={{ backgroundColor: hex }} />
              <span className="block px-3 py-2 text-sm"><b className="font-semibold">{nombre}</b><br /><span className="text-[#5B6B7B]">{hex}</span></span>
            </li>
          ))}
        </ul>
        <div className="mt-14 grid items-start gap-8 lg:grid-cols-2">
          <figure>
            <Zoom src={`${D}/tipografia.webp`} alt="Escala tipográfica en Montserrat, de Display a Leyenda, con tamaños para escritorio y móvil" className="rounded-xl border border-[#DBE3EB]" />
            <figcaption className="mt-3 text-sm text-[#5B6B7B]">Montserrat en todo el sitio, con escala para escritorio y móvil</figcaption>
          </figure>
          <figure>
            <Zoom src={`${D}/componentes.webp`} alt="Componentes del sistema: botones, pestañas, etiquetas y tarjetas" className="rounded-xl border border-[#DBE3EB]" />
            <figcaption className="mt-3 text-sm text-[#5B6B7B]">Componentes base</figcaption>
          </figure>
          <figure>
            <Zoom src={`${D}/navegacion.webp`} alt="Lineamientos de navegación: cabecera, submenús y menú móvil" className="rounded-xl border border-[#DBE3EB]" />
            <figcaption className="mt-3 text-sm text-[#5B6B7B]">Navegación</figcaption>
          </figure>
          <figure>
            <Zoom src={`${D}/color.webp`} alt="Paleta de color con sus usos y combinaciones de contraste" className="rounded-xl border border-[#DBE3EB]" />
            <figcaption className="mt-3 text-sm text-[#5B6B7B]">Color y contraste</figcaption>
          </figure>
        </div>
        <figure className="mt-8">
          <Zoom src={`${D}/accesibilidad.webp`} alt="Ocho requisitos de accesibilidad WCAG 2.1 AA: contraste, jerarquía, foco visible, áreas táctiles, texto alternativo, información en texto, idioma y enlaces claros" className="rounded-xl border border-[#DBE3EB]" />
        </figure>
      </section>

      {/* Iteración */}
      <section className="bg-[#EDF3F8]">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <Antetitulo>Iteración</Antetitulo>
          <H2>La primera propuesta pasó por una auditoría</H2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed">
            Revisé la primera versión del prototipo pantalla por pantalla y anoté cada mejora con su prioridad. De ahí salió la segunda versión: menú en minúsculas, tarjetas más legibles, antetítulos y más aire.
          </p>
          <div className="mt-12 grid items-start gap-8 lg:grid-cols-[1fr_1.4fr]">
            <figure>
              <Zoom src={`${D}/v1-inicio.webp`} alt="Primera versión del inicio, con menú en mayúsculas y tarjetas oscuras" className="max-h-[720px] rounded-xl bg-white" imgClassName="object-top" />
              <figcaption className="mt-3 text-sm text-[#5B6B7B]">Versión 1</figcaption>
            </figure>
            <div className="space-y-8">
              <figure>
                <Zoom src={`${D}/mejoras.webp`} alt="Lámina de auditoría con mejoras anotadas sobre el inicio" className="rounded-xl bg-white" />
                <figcaption className="mt-3 text-sm text-[#5B6B7B]">Mejoras anotadas por prioridad</figcaption>
              </figure>
              <figure>
                <Zoom src={`${D}/tarjetas.webp`} alt="Librería de tarjetas de noticias, proyectos y notas de opinión" className="rounded-xl bg-white" />
                <figcaption className="mt-3 text-sm text-[#5B6B7B]">Librería de tarjetas de la versión 2</figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* Prototipo v2 */}
      <section className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <Antetitulo>Prototipo</Antetitulo>
        <H2>Cada sección cuenta qué hace CEDRES</H2>
        <div className="mt-12 grid items-start gap-12 lg:grid-cols-[1.3fr_1fr]">
          <Zoom src={`${D}/inicio.webp`} alt="Inicio completo: hero, noticias y eventos, red internacional, proyectos de investigación, ¿Colaboramos? y notas de opinión" className="max-h-[900px] rounded-xl border border-[#DBE3EB]" imgClassName="object-top" />
          <ul className="divide-y divide-[#DBE3EB]">
            {DECISIONES.map(([t, d]) => (
              <li key={t} className="py-5 first:pt-0">
                <h3 className="text-lg font-semibold text-[#003058]">{t}</h3>
                <p className="mt-1 text-[16px] leading-relaxed text-[#5B6B7B]">{d}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-14 grid items-start gap-8 md:grid-cols-2">
          <figure>
            <Zoom src={`${D}/eventos.webp`} alt="Página de noticias y eventos con pestañas Próximos y Pasados, destacados con afiche y registro de actividades" className="max-h-[640px] rounded-xl border border-[#DBE3EB]" imgClassName="object-top" />
            <figcaption className="mt-3 text-sm text-[#5B6B7B]">Noticias y eventos</figcaption>
          </figure>
          <figure>
            <Zoom src={`${D}/nuestro-trabajo.webp`} alt="Página de publicaciones con filtros por tipo, año y autor" className="max-h-[640px] rounded-xl border border-[#DBE3EB]" imgClassName="object-top" />
            <figcaption className="mt-3 text-sm text-[#5B6B7B]">Publicaciones con filtros</figcaption>
          </figure>
        </div>
        <figure className="mx-auto mt-10 max-w-3xl">
          <Zoom src={`${D}/modal.webp`} alt="Pop-up con la biografía del director, Nicolás M. Perrone" className="rounded-xl border border-[#DBE3EB]" />
          <figcaption className="mt-3 text-sm text-[#5B6B7B]">Biografía del equipo en pop-up</figcaption>
        </figure>
      </section>

      {/* Móvil */}
      <section className="bg-[#003058] text-white">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <Antetitulo claro>Móvil</Antetitulo>
          <H2 claro>Pensado también para el celular</H2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[#DCE8F7]">
            Menú lateral con submenús visibles, enlaces de 44 px de alto y textos de proyectos recortados a tres líneas.
          </p>
          <div className="mt-12 grid grid-cols-1 items-start gap-6 sm:grid-cols-3">
            {[
              ['movil-inicio', 'Inicio en móvil', 'Inicio en un celular de 375 px', true],
              ['movil-menu', 'Menú abierto', 'Menú móvil abierto con submenús de Quiénes somos y Nuestro trabajo'],
              ['movil-modal', 'Biografía', 'Pop-up de biografía en móvil'],
            ].map(([f, cap, alt, largo]) => (
              <figure key={f}>
                <Zoom src={`${D}/${f}.webp`} alt={alt} className={`rounded-2xl bg-white ${largo ? 'max-h-[812px]' : ''}`} imgClassName="object-top" />
                <figcaption className="mt-3 text-sm text-[#99BFF2]">{cap}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Implementación */}
      <section className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <Antetitulo>Implementación</Antetitulo>
        <H2>Del Figma al sitio publicado</H2>
        <ul className="mt-10 grid gap-x-12 md:grid-cols-2">
          {OFICIO.map(([t, d]) => (
            <li key={t} className="border-t border-[#DBE3EB] py-5">
              <h3 className="text-lg font-semibold text-[#003058]">{t}</h3>
              <p className="mt-1 text-[16px] leading-relaxed text-[#5B6B7B]">{d}</p>
            </li>
          ))}
        </ul>
        <div className="mt-12 flex flex-col items-start gap-6 rounded-xl bg-[#003058] p-8 text-white md:flex-row md:items-center md:justify-between md:p-10">
          <p className="max-w-xl text-xl font-semibold">El sitio está publicado en español e inglés.</p>
          <Visitar />
        </div>
      </section>
    </main>
  );
}
