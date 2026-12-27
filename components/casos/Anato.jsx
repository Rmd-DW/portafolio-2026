import { Play } from 'lucide-react';
import Zoom from './Zoom';
import AtlasDemo from './AtlasDemo';
import { Investigacion, Arquitectura, Laboratorio } from './ProcesoAnato';

const D = '/casos/anato';
// El atlas pesa demasiado para el visor móvil de Figma: el celular abre la versión liviana.
const PROTO = 'https://www.figma.com/proto/ldkOLhGrmHbFMYc55Qhvo8/ANATO?node-id=300-5228&starting-point-node-id=300%3A5228';
const PROTO_CELULAR = 'https://www.figma.com/proto/DdEuGD1aJfJaAmFsX3Xrsp/ANATO?node-id=300-5228&starting-point-node-id=300%3A5228';

const BARRERAS = [
  ['48,4 %', 'Los términos', 'Casi la mitad señala la cantidad de terminología como su mayor obstáculo.'],
  ['2D a 3D', 'El espacio', 'Según los docentes, cuesta pasar de una lámina plana a comprender el cuerpo en tres dimensiones.'],
  ['71 %', 'El material', 'Estudia principalmente desde el celular o la tablet, con textos extensos que no fueron pensados para eso.'],
];

const PILARES = [
  ['Entrenamiento espacial', 'Un atlas por capas que se gira cada 45° para observar, comparar y ubicar estructuras.'],
  ['Microaprendizaje móvil', 'Lecciones cortas, un podcast opcional y retos breves que caben en una pausa.'],
  ['Rigor y juego', 'Contenido basado en el Latarjet y la Terminología Anatómica, con desafíos, premios y respuesta inmediata.'],
];

const PANTALLAS = [
  ['home', 'Inicio', 'Pantalla de inicio con TOM, racha, premios y accesos rápidos'],
  ['modulo', 'Módulo', 'Portada del Módulo 1, Introducción a la Anatomía'],
  ['lectura', 'Lectura', 'Lectura de la lección con objetivos y pistas rápidas'],
  ['podcast', 'Podcast', 'Podcast opcional de la lección con ANA como guía'],
  ['reto', 'Retos', 'Reto 1 de 10: cómo se define la anatomía, con cuatro alternativas'],
  ['gincana', 'Gincana', 'Pregunta de la Gincana con un músculo del brazo destacado en celeste'],
];

const GUIAS = [
  ['tom', 'TOM', 'Da la bienvenida'],
  ['ana', 'ANA', 'Guía el módulo y el podcast'],
  ['osteo', 'OSTEO', 'Acompaña en el atlas'],
  ['mio', 'MIO', 'Anima la Gincana'],
];

const PREMIOS = [
  ['medalla', 'Medalla de Generalidades', '8 de 10 retos de la Lección 1'],
  ['copa', 'Copa Gincana', '6 de 10 aciertos en el desafío'],
  ['estrella', 'Estrella del atlas', '5 huesos, 5 músculos y los 3 planos'],
];

const MISIONES = [
  ['Completar la Lección 1', 24, 95.8, 54.5],
  ['Desafío Gincana', 20, 100, 24.4],
  ['Explorar el atlas', 18, 94.4, 74.6],
  ['Revisar los logros', 17, 100, 4.8],
];

const ESCALAS = [
  ['6,3', '/7', 'facilidad de uso (16 respuestas)'],
  ['7,6', '/8', 'motivación en la Gincana (20 respuestas)'],
  ['4,8', '/5', 'utilidad percibida del atlas (18 respuestas)'],
  ['16', ' de 16', 'recomendarían ANATO'],
];

const CAMBIOS = [
  {
    k: 'atlas', titulo: 'Un tutorial que enseña con el gesto', dato: '17 de 18 personas tocaban la figura en vez de los puntos.',
    cambio: 'La lista de instrucciones pasó a una guía de tres pasos que señala qué tocar, cómo probarse y cómo girar.',
  },
  {
    k: 'reto4', titulo: 'La instrucción, antes que la imagen', dato: '87,1 % de clics errados en el Reto 4: se actuaba antes de leer.',
    cambio: 'La consigna quedó bajo la pregunta, el giro se hace con botones y las alternativas caben sin desplazarse.',
  },
  {
    k: 'intro', titulo: 'Etiquetas que no parecen botones', dato: '63,2 % de clics errados en la introducción del atlas.',
    cambio: 'Las píldoras se volvieron etiquetas con ícono y «Encontrar» ahora se llama «Ponte a prueba».',
  },
  {
    k: 'repaso', titulo: 'Repasar solo lo que falló', dato: 'En los comentarios pidieron tarjetas para repasar los errores.',
    cambio: 'El repaso ahora muestra únicamente los retos fallados, en tarjetas que se dan vuelta.',
  },
];

const pct = (n) => `${String(n).replace('.', ',')} %`;

const Ante = ({ children, claro }) => (
  <p className={`text-[13px] font-semibold uppercase tracking-[0.08em] ${claro ? 'text-[#CFC8E8]' : 'text-[#5034B8]'}`}>{children}</p>
);
const H2 = ({ children, claro }) => (
  <h2 className={`mt-2 max-w-3xl text-3xl font-bold leading-tight [text-wrap:balance] md:text-4xl ${claro ? 'text-white' : 'text-[#0B1C50]'}`}>
    {children}
    <span className="mt-4 block h-1 w-14 rounded-full bg-[#08C8D6]" aria-hidden="true" />
  </h2>
);
const Tel = ({ k, alt, className = '' }) => (
  <img src={`${D}/${k}.webp`} alt={alt} loading="lazy" width={412} height={892} className={`block h-auto w-full rounded-[26px] border-[5px] border-[#CFC8E8] bg-white ${className}`} />
);
const Lamina = ({ k, alt, cap, claro }) => (
  <figure>
    <Zoom src={`${D}/${k}.webp`} alt={alt} className={`rounded-[20px] border ${claro ? 'border-white/20' : 'border-[#CFC8E8]'}`} />
    <figcaption className={`mt-3 text-sm ${claro ? 'text-[#CFC8E8]' : 'text-[#52607C]'}`}>{cap}</figcaption>
  </figure>
);

/* ANATO: proyecto de título. Lo lúdico motiva (personajes, premios), lo científico enseña (atlas). */
export default function Anato() {
  return (
    <main className="caso bg-[#F8FAFF] text-[#0B1C50]">
      {/* Hero */}
      <section className="overflow-hidden bg-[linear-gradient(115deg,#0B1C50_0%,#1C1F6B_45%,#5034B8_100%)] text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 md:grid-cols-[1fr_1.05fr] md:py-24">
          <div>
            <h1><img src={`${D}/logo-blanco.svg`} alt="ANATO" width={320} height={91} className="-ml-2 h-auto w-64 md:w-80" /></h1>
            <p className="mt-8 text-2xl font-bold leading-snug [text-wrap:balance] md:text-3xl">Anatomía que invita a explorar</p>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-[#E4DEFA]">
              Una app móvil gamificada para estudiantes de primer año de carreras de la salud: lecciones breves, un atlas que se gira y un desafío para ponerse a prueba, sin perder el rigor científico.
            </p>
            <dl className="mt-10 grid gap-5 text-sm sm:grid-cols-2">
              {[
                ['Proyecto', 'Título de Diseño, Universidad de Valparaíso'],
                ['Mi rol', 'Investigación, identidad, UX/UI, prototipo y testeo'],
                ['Año', '2026'],
                ['Estado', 'Prototipo en alta fidelidad, probado con usuarios'],
              ].map(([t, d]) => (
                <div key={t}><dt className="text-[#CFC8E8]">{t}</dt><dd className="mt-1 font-semibold">{d}</dd></div>
              ))}
            </dl>
            {[[PROTO, 'hidden md:inline-flex'], [PROTO_CELULAR, 'inline-flex md:hidden']].map(([url, cls]) => (
              <a key={url} href={url} target="_blank" rel="noopener noreferrer" className={`${cls} group mt-10 items-center gap-3 rounded-full bg-white px-7 py-3.5 text-[15px] font-bold text-[#5034B8] transition hover:bg-[#F0EBFF] active:scale-95`}>
                <Play className="h-4 w-4 fill-current transition-transform group-hover:scale-110" aria-hidden="true" /> Abrir prototipo
              </a>
            ))}
          </div>
          <div className="relative">
            <img src={`${D}/laboratorio.webp`} alt="Personajes de ANATO en un laboratorio violeta, alrededor de un cráneo y un libro de anatomía" className="w-full rounded-[28px] shadow-2xl shadow-black/40" />
            <div className="relative z-10 -mt-20 hidden justify-center gap-6 lg:flex">
              <img src={`${D}/home.webp`} alt="Pantalla de inicio de ANATO" className="w-44 rounded-[24px] border-4 border-white shadow-2xl shadow-black/50" />
              <img src={`${D}/atlas/musculos-0.webp`} alt="Atlas de ANATO en la capa de músculos" className="mt-10 w-44 self-start rounded-[24px] shadow-2xl shadow-black/50" />
            </div>
          </div>
        </div>
      </section>

      {/* Problema */}
      <section className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <Ante>El problema</Ante>
        <H2>Miles de términos nuevos y un cuerpo que no es plano</H2>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#52607C]">
          Encuesté a 31 estudiantes, entrevisté a tres docentes de anatomía de la UV, la PUCV y la UPLA, y comparé cinco plataformas. Aparecieron tres barreras.
        </p>
        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {BARRERAS.map(([n, t, d]) => (
            <li key={t} className="rounded-[20px] border border-[#CFC8E8] bg-white p-7">
              <p className="text-4xl font-bold tracking-tight text-[#7352F6]">{n}</p>
              <h3 className="mt-4 text-lg font-bold">{t}</h3>
              <p className="mt-2 text-[16px] leading-relaxed text-[#52607C]">{d}</p>
            </li>
          ))}
        </ul>
        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          <Lamina k="journey" alt="Journey map de una estudiante de primer año en cinco etapas: cómo estudia hoy y cómo cambiaría con ANATO" cap="Recorrido de la estudiante, hoy y con ANATO" />
          <Lamina k="benchmark" alt="Tabla comparativa de Visible Body, Complete Anatomy, Anatomy.app, Kenhub, Duolingo y ANATO en ocho criterios" cap="Benchmark: el espacio poco atendido es una app móvil en español para primer año" />
        </div>
      </section>

      <Investigacion />

      {/* Propuesta */}
      <section className="bg-[#F0EBFF]">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <Ante>La propuesta</Ante>
          <H2>Leer, practicar y ponerse a prueba</H2>
          <ul className="mt-12 grid gap-x-10 gap-y-8 md:grid-cols-3">
            {PILARES.map(([t, d]) => (
              <li key={t}>
                <h3 className="text-lg font-bold">{t}</h3>
                <p className="mt-2 text-[16px] leading-relaxed text-[#52607C]">{d}</p>
              </li>
            ))}
          </ul>
          <ul className="-mx-6 mt-14 flex snap-x gap-5 overflow-x-auto px-6 pb-4 lg:mx-0 lg:grid lg:grid-cols-6 lg:gap-4 lg:overflow-visible lg:px-0">
            {PANTALLAS.map(([k, t, alt]) => (
              <li key={k} className="w-52 shrink-0 snap-start lg:w-auto">
                <Tel k={k} alt={alt} />
                <p className="mt-3 text-center text-sm font-semibold text-[#5034B8]">{t}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Atlas interactivo */}
      <section className="bg-[#0B1C50] text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 py-20 md:py-28 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <Ante claro>El atlas</Ante>
            <H2 claro>Pruébalo: cambia de capa y gira el cuerpo</H2>
            <p className="mt-6 text-lg leading-relaxed text-[#E4DEFA]">
              Huesos, músculos y planos comparten la misma posición y escala, así que al cambiar de capa se siente como un solo cuerpo. Son ocho vistas, una cada 45°.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-[#E4DEFA]">
              En «Explorar» se toca un punto y aparece su nombre y función. En «Ponte a prueba» la app pide una estructura y hay que encontrarla.
            </p>
          </div>
          <AtlasDemo />
        </div>
      </section>

      {/* Mundo e identidad */}
      <section className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <Ante>Identidad</Ante>
        <H2>Lo lúdico motiva, lo científico enseña</H2>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#52607C]">
          Separé dos registros visuales que nunca se mezclan. Personajes, premios y escenas en 3D acompañan; las figuras anatómicas conservan sus referencias y una orientación estable.
        </p>
        <ul className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {GUIAS.map(([k, n, d]) => (
            <li key={k} className="group overflow-hidden rounded-[20px] border border-[#CFC8E8] bg-white">
              <div className="overflow-hidden bg-[#F0EBFF]"><img src={`${D}/guia-${k}.webp`} alt={`${n}, personaje de ANATO`} loading="lazy" className="block h-auto w-full transition-transform duration-500 group-hover:scale-105" /></div>
              <div className="p-5"><h3 className="text-xl font-bold">{n}</h3><p className="mt-1 text-sm leading-snug text-[#52607C]">{d}</p></div>
            </li>
          ))}
        </ul>
        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          <Lamina k="logo-construccion" alt="Construcción del isotipo, una letra A sobre una retícula cuyo módulo es el diámetro del punto" cap="La A del isotipo, construida desde el diámetro de su punto" />
          <Lamina k="identidad" alt="Identidad visual: versiones del logotipo, paleta de siete colores, tipografías y elementos de interfaz" cap="Logotipo, color, tipografía e interfaz" />
        </div>
      </section>

      {/* Premios */}
      <section className="bg-[linear-gradient(115deg,#5034B8_0%,#7352F6_100%)] text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 md:py-28 lg:grid-cols-[1fr_1.7fr]">
          <div>
            <Ante claro>Premios</Ante>
            <H2 claro>Cada logro pide demostrar algo</H2>
            <p className="mt-6 text-lg leading-relaxed text-[#F0EBFF]">No se ganan por abrir pantallas, sino por acertar, identificar y encontrar. Quedan guardados en «Mis logros».</p>
          </div>
          <ul className="grid gap-6 sm:grid-cols-3">
            {PREMIOS.map(([k, t, d]) => (
              <li key={k} className="text-center">
                <img src={`${D}/${k}-tarjeta.webp`} alt={`Pantalla del premio: ${t}`} loading="lazy" className="mx-auto block h-auto w-full max-w-[300px] rounded-[24px] shadow-xl shadow-black/20 transition-transform duration-500 hover:-translate-y-2" />
                <h3 className="mt-4 text-[16px] font-bold">{t}</h3>
                <p className="mt-1 text-sm text-[#F0EBFF]">{d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Arquitectura />

      {/* Proceso */}
      <section className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <Ante>Proceso</Ante>
        <H2>Del boceto al prototipo</H2>
        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          <Lamina k="wireflow" alt="Wireflows bocetados del onboarding, el inicio y la Lección 1" cap="Primeros wireflows, bocetados en Excalidraw" />
          <Lamina k="wireframes" alt="Wireframes del onboarding, el inicio y la Lección 1" cap="Wireframes en Figma" />
          <Lamina k="userflow" alt="Userflow de ANATO: del splash al inicio y sus cuatro ramas, módulos, desafío, atlas y perfil" cap="Recorrido del usuario y condiciones de cada premio" />
          <Lamina k="recompensas" alt="Sistema de recompensas: medalla, copa, estrella y señales de acierto, error, check y reintento" cap="Sistema de recompensas y señales" />
        </div>
      </section>

      {/* Testeo */}
      <section className="border-y border-[#CFC8E8] bg-white">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <Ante>Testeo en Maze</Ante>
          <H2>Las cuatro misiones superaron el 94 % de éxito</H2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#52607C]">
            Participaron 24 personas: 9 por enlace y 15 en laboratorio. Casi todas completaron las tareas, pero los clics errados mostraron dónde estaba la dificultad.
          </p>
          <Laboratorio />
          <div className="mt-14 grid gap-12 lg:grid-cols-[1.5fr_1fr]">
            <div>
              <div className="flex gap-6 text-sm text-[#52607C]" aria-hidden="true">
                <span className="flex items-center gap-2"><span className="h-3 w-3 rounded-full bg-[#7352F6]" />Éxito</span>
                <span className="flex items-center gap-2"><span className="h-3 w-3 rounded-full bg-[#C2353B]" />Clics errados</span>
              </div>
              <ul className="mt-6 space-y-7">
                {MISIONES.map(([t, n, e, c]) => (
                  <li key={t}>
                    <p className="flex flex-wrap items-baseline justify-between gap-x-4"><b className="font-bold">{t}</b><span className="text-sm text-[#52607C]">{n} participantes</span></p>
                    {[['Éxito', e, '#7352F6'], ['Clics errados', c, '#C2353B']].map(([l, v, col]) => (
                      <div key={l} className="mt-2 flex items-center gap-3">
                        <span className="sr-only">{l}</span>
                        <span className="h-2.5 flex-1 overflow-hidden rounded-full bg-[#F0EBFF]" aria-hidden="true"><span className="block h-full rounded-full" style={{ width: `${v}%`, backgroundColor: col }} /></span>
                        <span className="w-16 text-right text-sm font-semibold tabular-nums">{pct(v)}</span>
                      </div>
                    ))}
                  </li>
                ))}
              </ul>
            </div>
            <dl className="grid grid-cols-2 content-start gap-4">
              {ESCALAS.map(([n, de, t]) => (
                <div key={t} className="flex flex-col-reverse justify-end rounded-[20px] bg-[#F0EBFF] p-5">
                  <dt className="mt-2 text-sm leading-snug text-[#52607C]">{t}</dt>
                  <dd className="whitespace-nowrap text-3xl font-bold tracking-tight">{n}<span className="text-lg text-[#5034B8]">{de}</span></dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="mt-14"><Lamina k="mapas-calor" alt="Mapas de calor de las tres pantallas con más clics errados: atlas interactivo, Reto 4 e introducción del atlas" cap="Tres pantallas concentraron los clics errados" /></div>
        </div>
      </section>

      {/* Iteración */}
      <section className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <Ante>Iteración</Ante>
        <H2>Lo que cambié después de mirar los toques</H2>
        <div className="mt-14 grid gap-x-12 gap-y-16 lg:grid-cols-2">
          {CAMBIOS.map(({ k, titulo, dato, cambio }) => (
            <article key={k}>
              <div className="grid grid-cols-2 gap-4 rounded-[28px] bg-[#F0EBFF] p-5 sm:gap-6 sm:p-7">
                {[['antes', 'Antes'], ['despues', 'Después']].map(([s, l]) => (
                  <figure key={s}>
                    <Tel k={`${k}-${s}`} alt={`${l}: ${titulo.toLowerCase()}`} />
                    <figcaption className={`mt-3 text-center text-sm font-semibold ${s === 'antes' ? 'text-[#52607C]' : 'text-[#5034B8]'}`}>{l}</figcaption>
                  </figure>
                ))}
              </div>
              <h3 className="mt-6 text-xl font-bold">{titulo}</h3>
              <p className="mt-2 text-[16px] font-semibold leading-relaxed text-[#5034B8]">{dato}</p>
              <p className="mt-1 text-[16px] leading-relaxed text-[#52607C]">{cambio}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Alcance */}
      <section className="bg-[#0B1C50] text-white">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-2 md:py-28">
          <div>
            <Ante claro>Alcance</Ante>
            <H2 claro>Validé el uso, no el aprendizaje</H2>
            <p className="mt-6 text-lg leading-relaxed text-[#E4DEFA]">
              El testeo midió usabilidad y percepción. Los 15 participantes presenciales eran mis alumnos de Diseño de Interfaz, así que evaluaron la interacción y no el contenido anatómico. Los cambios de la iteración todavía no se vuelven a probar.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-bold">Lo que sigue</h3>
            <ul className="mt-4">
              {['Revisar el contenido, el atlas y el podcast con especialistas.', 'Repetir las mismas misiones con estudiantes de carreras de la salud.', 'Sumar las lecciones de Artrología y Miología.', 'Desarrollar la app nativa, con modelos 3D reales.'].map((t) => (
                <li key={t} className="border-t border-white/20 py-4 text-[16px] leading-relaxed text-[#E4DEFA]">{t}</li>
              ))}
            </ul>
            <p className="mt-6 text-sm leading-relaxed text-[#CFC8E8]">Ilustraciones y figuras generadas con IA bajo mi dirección de arte. La investigación, el análisis y las decisiones de diseño son propios.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
