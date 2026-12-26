import Zoom from './Zoom';

const D = '/casos/revo';
const RONDAS = [
  ['1', 'Moderada: observar', 'Cinco personas en sesiones remotas por Lookback, pensando en voz alta mientras hacían las tareas.', [['5', 'personas'], ['60 %', 'tasa de éxito'], ['83,2', 'SUS']], 'Filtros, mapa y ubicación no calzaban con lo que la gente esperaba.'],
  ['2', 'No moderada: medir', 'Reciclar y compartir en Maze, sin acompañamiento, para medir aciertos y errores con más personas.', [['31', 'personas'], ['77,7', 'SUS (suficiente: 68)']], 'Se presionaban botones antes que tarjetas: convenía unir texto e ícono.'],
];
/* Las personas autorizaron publicar su nombre e imagen. */
const LAMINAS = [
  ['Macarena Cuevas', 'No logra activar el filtro y queda detenida', 3], ['Macarena Cuevas', 'No reconoce cuál es la campaña', 1],
  ['Abel Ramos', 'No quiere compartir su ubicación', 3], ['Abel Ramos', 'Toca el texto en vez del botón de compartir', 1],
  ['Catherine Sepúlveda', 'No reconoce el ícono de filtros', 3], ['Catherine Sepúlveda', 'No completa la tarea de compartir', 2],
  ['Claudia Campos', 'Busca en el mapa en vez de filtrar', 3], ['Claudia Campos', 'Intenta deslizar la distancia', 3],
  ['Francisca Contreras', 'Busca activar la ubicación en el menú', 2], ['Francisca Contreras', 'Comparte la campaña sin problemas', 0],
];
/* Pruebas en Maze: [título, qué mostró, dato] */
const MAZE = [
  ['Compartir: avance por pantalla', 'La mayor caída ocurre al crear la cuenta.', '27,8 % llegó al final'],
  ['Registro', 'Intentaban escribir sus propios datos en el prototipo.', '74 % de clics erróneos'],
  ['Campaña', 'La mitad tocó el ícono de compartir y la otra mitad, el texto.', '17 % de clics erróneos'],
  ['Reciclar: avance por pantalla', 'La mayor caída ocurre en el mapa y los filtros.', '13,3 % llegó al final'],
  ['Inicio', 'Se presionaban botones y no tarjetas.', '47 % de clics erróneos'],
  ['Ubicación', 'Buscaban activarla por toda la pantalla.', null],
  ['Mapa', 'Exploraban puntos que el prototipo aún no tenía activos.', '62 % de clics erróneos'],
  ['Cómo resultó la tarea de reciclar', 'Aun con esas caídas, quienes respondieron la sintieron fácil.', '6,4 de 7'],
];
const EVOLUCION = [
  ['filtros', 'Filtros', 'El ícono solo no se entendía y había que pasar por tres ventanas.', 'Botón con ícono y texto, y un solo paso para filtrar.'],
  ['ubicacion', 'Ubicación', 'El aviso no decía dónde tocar y se buscaba en el menú inferior.', 'El mensaje indica la acción: "Presiona para activar ubicación".'],
  ['inicio', 'Inicio', 'No se reconocía la campaña y se presionaban botones antes que tarjetas.', 'Banner completo clicable y accesos con ícono y texto.'],
  ['campana', 'Campaña', 'Se tocaba el texto, no el botón flotante de compartir.', 'Botón "Compartir" a todo el ancho, con ícono y texto.'],
];
/* [archivo, etiqueta, es del rediseño propio] */
const ETAPAS = [['1', 'Wireframe del equipo', false], ['2', 'Versión probada', false], ['wf', 'Mi wireframe', true], ['3', 'Mi rediseño final', true]];
const COLOR = ['bg-[#B9E5C9]', 'bg-[#A9CDF0]', 'bg-[#FFD966]', 'bg-[#F7B27A]'];

const Carrusel = ({ titulo, texto, etiqueta, items }) => (
  <div className="mx-auto mt-16 max-w-6xl">
    <h3 className="px-6 text-2xl font-bold">{titulo}</h3>
    <p className="mt-2 px-6 text-[#DDF3E8]">{texto}</p>
    <ul tabIndex={0} aria-label={etiqueta} className="mt-6 flex snap-x scroll-px-6 gap-5 overflow-x-auto px-6 pb-5">
      {items.map(({ src, alt, nombre, detalle, dato, color }) => (
        <li key={src} className="w-[82vw] max-w-[440px] shrink-0 snap-start">
          <Zoom src={`${D}/${src}.webp`} alt={alt} className="rounded-2xl" />
          <p className="mt-3 font-bold">{nombre}</p>
          <p className="mt-1 leading-snug text-[#DDF3E8]">{detalle}</p>
          {dato && <span className={`mt-2 inline-block rounded-full px-3 py-1 text-sm font-bold text-[#17322A] ${color}`}>{dato}</span>}
        </li>
      ))}
    </ul>
  </div>
);
const num = (i) => String(i + 1).padStart(2, '0');

/* El centro del caso: probar, encontrar el error y rediseñar. */
export default function ProcesoRevo() {
  return (
    <>
      <section id="proceso" className="bg-[#0B4F3C] py-20 text-white md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="max-w-3xl text-3xl font-extrabold leading-tight md:text-5xl">Probar, encontrar el error y rediseñar</h2>
          <div className="mt-12 grid gap-10 md:grid-cols-2 md:gap-16">
            {RONDAS.map(([n, t, d, cifras, r]) => (
              <article key={n} className="border-t border-white/30 pt-6">
                <h3 className="text-2xl font-bold">{t}</h3>
                <p className="mt-3 leading-relaxed text-[#DDF3E8]">{d}</p>
                <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-4">
                  {cifras.map(([c, e]) => <div key={e} className="flex flex-col-reverse justify-end"><dt className="text-sm text-[#DDF3E8]">{e}</dt><dd className="text-4xl font-extrabold text-[#B9F27C]">{c}</dd></div>)}
                </dl>
                <p className="mt-6 text-lg font-bold leading-snug">{r}</p>
              </article>
            ))}
          </div>
        </div>
        <Carrusel
          titulo="Moderada: dónde falló el diseño con cada persona"
          texto="Desliza para ver las diez láminas y tócalas para ampliarlas."
          etiqueta="Láminas de las pruebas moderadas"
          items={LAMINAS.map(([p, e, s], i) => ({ src: `prueba-${num(i)}`, alt: `Prueba moderada con ${p}: ${e}. Severidad ${s}`, nombre: p, detalle: e, dato: `Severidad ${s}`, color: COLOR[s] }))}
        />
        <p className="mx-auto mt-2 max-w-6xl px-6 text-sm text-[#C9F2DF]">Severidad de 0 a 4: 0 no es un problema y 3 es un problema mayor, de prioridad alta.</p>
        <Carrusel
          titulo="No moderada: dónde tocaron y dónde se fueron"
          texto="Resultados de Maze: avance por tarea, mapas de calor y opinión de los participantes."
          etiqueta="Láminas de las pruebas no moderadas"
          items={MAZE.map(([t, e, d], i) => ({ src: `maze-${num(i)}`, alt: `Prueba no moderada, ${t}: ${e}${d ? ` ${d}` : ''}`, nombre: t, detalle: e, dato: d, color: 'bg-[#B9F27C]' }))}
        />
      </section>

      <section id="wireframes" className="mx-auto max-w-6xl px-6 pt-20 md:pt-28">
        <h2 className="max-w-3xl text-3xl font-extrabold leading-tight text-[#0B4F3C] md:text-5xl">Mis wireframes en mediana fidelidad</h2>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed">Después de las pruebas rediseñé la app por mi cuenta. Partí por ordenar cada flujo antes de diseñar las pantallas nuevas.</p>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <Zoom src={`${D}/wireframes-1.webp`} alt="Wireframes del rediseño: registro, onboarding, inicio y compartir en redes sociales" className="rounded-3xl" />
          <Zoom src={`${D}/wireframes-2.webp`} alt="Wireframes del rediseño: selección de material, mapa, filtros, contacto y mensajes" className="rounded-3xl" />
        </div>
      </section>

      <section id="evolucion" className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <h2 className="max-w-3xl text-3xl font-extrabold leading-tight text-[#0B4F3C] md:text-5xl">Cómo evolucionaron las pantallas</h2>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed">El primer wireframe y la versión probada son del equipo. El segundo wireframe y las pantallas finales son parte de mi rediseño.</p>
        <div className="mt-12 grid gap-x-14 gap-y-16 md:grid-cols-2">
          {EVOLUCION.map(([k, t, antes, despues]) => (
            <article key={k}>
              <h3 className="text-2xl font-bold">{t}</h3>
              <ol className="mt-5 grid grid-cols-2 gap-x-3 gap-y-5 sm:grid-cols-4">
                {ETAPAS.map(([f, e, mio]) => (
                  <li key={f}>
                    <div className={`aspect-[9/16] overflow-hidden rounded-2xl bg-[#ECEFF3] ${mio ? 'ring-[3px] ring-[#069C75]' : 'ring-1 ring-[#CFE6DA]'}`}>
                      <img src={`${D}/evo-${k}-${f}.webp`} alt={`${t}: ${e.toLowerCase()}`} loading="lazy" className={`h-full w-full ${mio ? 'object-cover' : 'object-contain'}`} />
                    </div>
                    <p className={`mt-3 text-center text-sm font-semibold leading-snug ${mio ? 'text-[#0B6B50]' : ''}`}>{e}</p>
                  </li>
                ))}
              </ol>
              <dl className="mt-5 space-y-3 leading-relaxed">
                <div><dt className="font-bold">Qué falló</dt><dd>{antes}</dd></div>
                <div><dt className="font-bold text-[#0B6B50]">Qué cambió</dt><dd>{despues}</dd></div>
              </dl>
            </article>
          ))}
        </div>
        <p className="mt-14 max-w-2xl text-lg leading-relaxed"><strong>Lo que sigue:</strong> ofrecer el listado de recicladores sin pedir la ubicación, algo que las pruebas recomendaron y aún no está en el prototipo.</p>
      </section>
    </>
  );
}
