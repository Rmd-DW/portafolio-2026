import Zoom from './Zoom';

const D = '/casos/appano';
const BRAND = '#2F296B';

const FLUJOS = [
  ['Acceso y registro', 'Bienvenida, ingreso, registro con validaciones, recuperación de contraseña y términos, en 13 pantallas.'],
  ['Reportar en tres pasos', 'Tipo de violencia, detalles del hecho y revisión antes de enviar, con una barra que muestra el avance.'],
  ['Ayuda', 'Teléfonos para emergencias y orientación, preguntas frecuentes y centros de apoyo de la región.'],
  ['Infórmate', 'Los reportes propios y gráficos de lo que se reporta en la comuna y la región.'],
];

const CUIDADOS = [
  ['Recordatorio al entrar', 'Antes del primer paso, la app explica que los datos quedan bajo estricta confidencialidad y que el reporte es anónimo.'],
  ['Nunca reemplaza una denuncia', 'Se dice al registrarse, al crear el reporte y en las preguntas frecuentes, para no generar falsas expectativas.'],
  ['Confirmar antes de enviar', 'Un aviso pide confirmar el envío y permite volver a editar cualquier respuesta.'],
  ['Ayuda justo después', 'Al enviar, el agradecimiento lleva directo a Ayuda y muestra los fonos 1455 y 149.'],
];

const PRINCIPIOS = [
  ['Un solo primario', 'Una acción principal por pantalla, en naranja. El naranja no se usa para decorar.'],
  ['Celeste informa', 'Los desplegables y acordeones informativos son celestes, nunca acciones.'],
  ['Legible siempre', 'Space Grotesk desde 16 px y áreas táctiles de 44 px o más.'],
  ['Calma y claridad', 'Frases simples, sin tecnicismos ni presión: la app acompaña a personas en una situación difícil.'],
];

const Ante = ({ children, claro }) => (
  <p className={`text-[13px] font-semibold uppercase tracking-[0.08em] ${claro ? 'text-[#BEC9FF]' : 'text-[#C2410C]'}`}>{children}</p>
);
const H2 = ({ children, claro }) => (
  <h2 className={`mt-2 max-w-3xl text-3xl font-bold leading-tight md:text-4xl ${claro ? 'text-white' : 'text-[#2F296B]'}`}>{children}</h2>
);
const Lista = ({ items, claro }) => (
  <ul className="grid gap-x-10 md:grid-cols-2">
    {items.map(([t, d]) => (
      <li key={t} className={`border-t py-5 ${claro ? 'border-white/20' : 'border-[#BEC9FF]'}`}>
        <h3 className={`text-lg font-semibold ${claro ? 'text-white' : 'text-[#2F296B]'}`}>{t}</h3>
        <p className={`mt-1 text-[16px] leading-relaxed ${claro ? 'text-[#E5E9FF]' : 'text-[#555555]'}`}>{d}</p>
      </li>
    ))}
  </ul>
);
const Tel = ({ src, alt, cap, alto }) => (
  <figure>
    <Zoom src={src} alt={alt} className={`rounded-[28px] border-[6px] border-[#2F296B] bg-white ${alto ? 'max-h-[620px]' : ''}`} imgClassName="object-top" />
    {cap && <figcaption className="mt-3 text-center text-sm text-[#555555]">{cap}</figcaption>}
  </figure>
);

/* Appaño: diseño y front-end de una app para reportar violencia de género. El cuidado de la usuaria es el centro. */
export default function Appano() {
  return (
    <main className="caso bg-[#F7F5FF] text-[#111111]">
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#E5E9FF] via-[#F7E3EA] to-[#FAD9CC]">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 md:grid-cols-[1.1fr_1fr] md:py-24">
          <div>
            <Ante>Proyecto Descentrando · Anillo ATE220051</Ante>
            <h1 className="mt-3 text-5xl font-bold tracking-tight text-[#2F296B] md:text-6xl">Appaño</h1>
            <p className="mt-2 text-xl font-medium text-[#2F296B]">Reporta e infórmate</p>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#444444]">
              Una app móvil para reportar situaciones de violencia de género y reunir datos a nivel regional, creando conocimiento comunitario. Pensada para acompañar a personas en un momento difícil, con flujos claros y la seguridad de la usuaria primero.
            </p>
            <dl className="mt-10 grid gap-5 text-sm sm:grid-cols-2">
              <div><dt className="text-[#555555]">Mi rol</dt><dd className="mt-1 font-semibold text-[#2F296B]">Diseño UX/UI y desarrollo front-end</dd></div>
              <div><dt className="text-[#555555]">Tecnología</dt><dd className="mt-1 font-semibold text-[#2F296B]">React Native + Expo</dd></div>
              <div><dt className="text-[#555555]">Año</dt><dd className="mt-1 font-semibold text-[#2F296B]">2026</dd></div>
              <div><dt className="text-[#555555]">Estado</dt><dd className="mt-1 font-semibold text-[#2F296B]">En desarrollo</dd></div>
            </dl>
          </div>
          <div className="mx-auto grid w-full max-w-md grid-cols-2 items-start gap-5">
            <img src={`${D}/bienvenida.webp`} alt="Pantalla de bienvenida de Appaño con el logo de la mano y los botones Ingresar y Crear cuenta" className="rounded-[28px] border-[6px] border-[#2F296B] shadow-xl" />
            <img src={`${D}/reportar.webp`} alt="Paso 1 del reporte: elegir el tipo de violencia, con violencia psicológica seleccionada y su definición" className="mt-12 rounded-[28px] border-[6px] border-[#2F296B] shadow-xl" />
          </div>
        </div>
      </section>

      {/* Punto de partida */}
      <section className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <div className="grid items-center gap-12 md:grid-cols-[1fr_280px]">
          <div>
            <Ante>Punto de partida</Ante>
            <H2>Reportar algo así no puede ser un trámite más</H2>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed">
              La versión actual rediseña el prototipo anterior desde el contenido: cada tipo de violencia se define en la misma tarjeta, el reporte se divide en pasos cortos y la app explica qué pasa con los datos antes de pedirlos.
            </p>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed">
              Además del diseño, programé el front-end en React Native, y mantuve el Figma alineado con el código de la app.
            </p>
          </div>
          <figure>
            <Zoom src={`${D}/antes-reportar.webp`} alt="Versión anterior de la pantalla de reporte, con una lista de tipos de violencia y el botón Crear reporte" className="max-h-[520px] rounded-[28px] border-[6px] border-[#BEC9FF] bg-white" imgClassName="object-top" />
            <figcaption className="mt-3 text-center text-sm text-[#555555]">Prototipo anterior</figcaption>
          </figure>
        </div>
      </section>

      {/* Identidad */}
      <section className="bg-[#2F296B] text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28">
          <div>
            <Ante claro>Identidad</Ante>
            <H2 claro>Una mano que dice basta y acompaña</H2>
            <p className="mt-5 text-lg leading-relaxed text-[#E5E9FF]">
              Exploré varias ideas, desde bocas que hablan hasta manos, y elegí una mano de trazo continuo en azul. Funciona sola como ícono de la app y junto al lema «Reporta e infórmate».
            </p>
          </div>
          <figure>
            <Zoom src={`${D}/logos.webp`} alt="Exploración de logos de Appaño: variantes con bocas y con manos sobre fondo negro" className="rounded-xl" />
            <figcaption className="mt-3 text-sm text-[#BEC9FF]">Exploración de logo</figcaption>
          </figure>
        </div>
        <div className="mx-auto max-w-6xl px-6 pb-20 md:pb-28">
          <Zoom src={`${D}/portada.webp`} alt="Portada del archivo de diseño de Appaño con el logo, el lema y siluetas en degradado lavanda y durazno" className="rounded-xl" />
        </div>
      </section>

      {/* Flujos */}
      <section className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <Ante>Arquitectura</Ante>
        <H2>Tres pestañas: Reportar, Ayuda e Infórmate</H2>
        <div className="mt-10"><Lista items={FLUJOS} /></div>
        <figure className="mt-14">
          <Zoom src={`${D}/flujo-reporte.webp`} alt="Flujo completo del reporte: recordatorio, tipo de violencia, detalles, revisión, confirmación, envío, agradecimiento y detalle del reporte" className="rounded-xl border border-[#BEC9FF] bg-white" />
          <figcaption className="mt-3 text-sm text-[#555555]">Flujo del reporte, de principio a fin</figcaption>
        </figure>
        <figure className="mt-10">
          <Zoom src={`${D}/flujo-acceso.webp`} alt="Flujo de acceso y registro con estados de error, desplegables, recuperación de contraseña y términos" className="rounded-xl border border-[#BEC9FF] bg-white" />
          <figcaption className="mt-3 text-sm text-[#555555]">Acceso y registro, con todos sus estados</figcaption>
        </figure>
      </section>

      {/* Cuidado */}
      <section className="bg-[#FAEAE8]">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <Ante>Diseño con cuidado</Ante>
          <H2>Cada pantalla sabe en qué momento está la persona</H2>
          <div className="mt-10"><Lista items={CUIDADOS} /></div>
          <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-3">
            <Tel src={`${D}/gracias.webp`} alt="Aviso de agradecimiento tras enviar el reporte, con acceso a Ayuda y los fonos 1455 y 149" cap="Gracias y apoyo" alto />
            <Tel src={`${D}/ayuda.webp`} alt="Pantalla Ayuda con fonos de emergencia 133 y 134, orientación, preguntas frecuentes y centros de apoyo de la región de Valparaíso" cap="Ayuda" alto />
            <Tel src={`${D}/informate.webp`} alt="Pantalla Infórmate con mis reportes y los tipos de violencia más reportados en la comuna" cap="Infórmate" alto />
          </div>
        </div>
      </section>

      {/* Sistema */}
      <section className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <Ante>Sistema de diseño</Ante>
        <H2>El Figma y el código dicen lo mismo</H2>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed">
          Armé un sistema con variables que reflejan el tema del código (theme.js). Cada componente del UI Kit indica el archivo donde vive en el proyecto, así diseño y desarrollo no se desalinean.
        </p>
        <div className="mt-10"><Lista items={PRINCIPIOS} /></div>
        <div className="mt-14 grid items-start gap-8 lg:grid-cols-2">
          <figure>
            <Zoom src={`${D}/colores.webp`} alt="Tokens de color de Appaño: marca y acción, celestes, superficies, estado y gráficos" className="rounded-xl border border-[#BEC9FF] bg-white" />
            <figcaption className="mt-3 text-sm text-[#555555]">Tokens de color enlazados a variables</figcaption>
          </figure>
          <figure>
            <Zoom src={`${D}/componentes.webp`} alt="Catálogo de componentes con marca, navegación, acciones, formularios, tarjetas y overlays" className="max-h-[720px] rounded-xl border border-[#BEC9FF] bg-white" imgClassName="object-top" />
            <figcaption className="mt-3 text-sm text-[#555555]">Componentes con su archivo de código</figcaption>
          </figure>
        </div>
        <figure className="mt-8">
          <Zoom src={`${D}/patrones.webp`} alt="Patrones y reglas: anatomía de una pantalla, uso del color, tono del contenido y accesibilidad" className="rounded-xl border border-[#BEC9FF] bg-white" />
          <figcaption className="mt-3 text-sm text-[#555555]">Patrones, tono y accesibilidad</figcaption>
        </figure>
      </section>

      {/* Próximo */}
      <section className="bg-[#2F296B] text-white">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <Ante claro>Lo que viene</Ante>
          <H2 claro>Mi actividad, con datos más fáciles de leer</H2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[#E5E9FF]">
            La propuesta de rediseño ordena los reportes propios y la información de la zona en gráficos de barras, línea y dona, e incluye los estados sin reportes y de carga.
          </p>
          <Zoom src={`${D}/actividad.webp`} alt="Rediseño propuesto de Mi actividad: cinco pantallas con gráficos, estado vacío y estado de carga" className="mt-12 rounded-xl" />
          <p className="mt-10 text-sm text-[#BEC9FF]">Los datos que aparecen en las pantallas son de ejemplo.</p>
        </div>
      </section>
    </main>
  );
}
