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
const EVOLUCION = [
  ['filtros', 'Filtros', 'El ícono solo no se entendía y había que pasar por tres ventanas.', 'Botón con ícono y texto, y un solo paso para filtrar.'],
  ['ubicacion', 'Ubicación', 'El aviso no decía dónde tocar y se buscaba en el menú inferior.', 'El mensaje indica la acción: "Presiona para activar ubicación".'],
  ['inicio', 'Inicio', 'No se reconocía la campaña y se presionaban botones antes que tarjetas.', 'Banner completo clicable y accesos con ícono y texto.'],
  ['campana', 'Campaña', 'Se tocaba el texto, no el botón flotante de compartir.', 'Botón "Compartir" a todo el ancho, con ícono y texto.'],
];
const ETAPAS = ['Wireframe', 'Versión probada', 'Mi rediseño'];
const COLOR = ['bg-[#B9E5C9]', 'bg-[#A9CDF0]', 'bg-[#FFD966]', 'bg-[#F7B27A]'];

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
        <div className="mx-auto mt-16 max-w-6xl">
          <h3 className="px-6 text-2xl font-bold">Dónde falló el diseño con cada persona</h3>
          <p className="mt-2 px-6 text-[#DDF3E8]">Desliza para ver las diez láminas y tócalas para ampliarlas.</p>
          <ul tabIndex={0} aria-label="Láminas de las pruebas moderadas" className="mt-6 flex snap-x scroll-px-6 gap-5 overflow-x-auto px-6 pb-5">
            {LAMINAS.map(([p, e, s], i) => (
              <li key={i} className="w-[82vw] max-w-[440px] shrink-0 snap-start">
                <Zoom src={`${D}/prueba-${String(i + 1).padStart(2, '0')}.webp`} alt={`Prueba moderada con ${p}: ${e}. Severidad ${s}`} className="rounded-2xl" />
                <p className="mt-3 font-bold">{p}</p>
                <p className="mt-1 leading-snug text-[#DDF3E8]">{e}</p>
                <span className={`mt-2 inline-block rounded-full px-3 py-1 text-sm font-bold text-[#17322A] ${COLOR[s]}`}>Severidad {s}</span>
              </li>
            ))}
          </ul>
          <p className="mt-2 px-6 text-sm text-[#C9F2DF]">Severidad de 0 a 4: 0 no es un problema y 3 es un problema mayor, de prioridad alta.</p>
        </div>
      </section>

      <section id="evolucion" className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <h2 className="max-w-3xl text-3xl font-extrabold leading-tight text-[#0B4F3C] md:text-5xl">Cómo evolucionaron las pantallas</h2>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed">El wireframe y la versión probada son del equipo. El rediseño lo hice después, por mi cuenta, a partir de lo que mostraron las pruebas.</p>
        <div className="mt-12 grid gap-x-14 gap-y-16 md:grid-cols-2">
          {EVOLUCION.map(([k, t, antes, despues]) => (
            <article key={k}>
              <h3 className="text-2xl font-bold">{t}</h3>
              <ol className="mt-5 grid grid-cols-3 gap-3">
                {ETAPAS.map((e, i) => (
                  <li key={e}>
                    <div className={`aspect-[9/16] overflow-hidden rounded-2xl bg-[#ECEFF3] ${i === 2 ? 'ring-4 ring-[#069C75]' : 'ring-1 ring-[#CFE6DA]'}`}>
                      <img src={`${D}/evo-${k}-${i + 1}.webp`} alt={`${t}: ${e.toLowerCase()}`} loading="lazy" className={`h-full w-full ${i === 2 ? 'object-cover' : 'object-contain'}`} />
                    </div>
                    <p className={`mt-3 text-center text-sm font-semibold ${i === 2 ? 'text-[#0B6B50]' : ''}`}>{e}</p>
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
