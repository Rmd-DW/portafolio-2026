import Zoom from './Zoom';

const D = '/casos/revo';
const PROTOTIPO = 'https://www.figma.com/proto/w8PfseLySXzT4QqEdZbK5M/REVO?node-id=565-6703&starting-point-node-id=565%3A6703&scaling=scale-down';
const EMBED = 'https://embed.figma.com/proto/w8PfseLySXzT4QqEdZbK5M/REVO?node-id=565-6703&starting-point-node-id=565%3A6703&scaling=scale-down&embed-host=portafolio';
const FLUJOS = [
  ['Primeros pasos', 'Splash y minitour para entender la app antes de empezar.', 'inicio', ['Splash', 'Marca', 'Bienvenida', 'Ordena', 'Vamos']],
  ['Encontrar a quién le sirve', 'Se elige el material, se filtra en el mapa y se ve el detalle del emprendedor.', 'proceso', ['Home', 'Material', 'Filtros', 'Emprendedor en el mapa', 'Detalle']],
  ['Coordinar el retiro', 'Contacto directo, mensajes y confirmación del agendamiento.', 'agenda', ['Contacto', 'Mensajes', 'Retiro agendado', 'Retiro agendado, alternativa']],
  ['Difundir y ganar', 'Compartir una campaña en redes entrega Greenpoints.', 'campana', ['Home', 'Campaña', 'Greenpoint']],
];
const HALLAZGOS = [
  [3, 'Los filtros bloqueaban el avance', 'Habilitar el menú y permitir seguir sin filtrar.'],
  [3, 'Algunas personas no querían activar su ubicación', 'Ofrecer el listado de recicladores sin pedir el GPS.'],
  [3, 'El ícono de filtros no se reconocía', 'Agregar un texto que indique su función y mejorar la jerarquía.'],
  [3, 'El selector de distancia no se podía deslizar', 'Hacer que responda al gesto que la gente ya intenta.'],
  [1, 'No se entendía cuál era la campaña', 'Titularla y hacer clicable todo el banner.'],
];
const PRUEBAS = [
  ['Moderada', 'Cualitativa · en tiempo real', [
    ['Con quiénes', '5 personas, en sesiones remotas y grabadas en Lookback, pensando en voz alta.'],
    ['Tareas', 'Registrarse, elegir un material, contactar a un recolector y compartir una campaña.'],
    ['Qué se midió', 'Tasa de éxito, tiempo por tarea, SEQ, SUS y severidad de cada problema.'],
    ['Qué mostró', 'El modelo mental de las personas no era el del equipo, sobre todo en filtros, mapa y ubicación.'],
  ]],
  ['No moderada', 'Cuantitativa · a distancia', [
    ['Con quiénes', '31 personas, cada una por su cuenta en Maze.'],
    ['Tareas', 'Registrarse y compartir una campaña; buscar dónde reciclar cartón y contactar a una emprendedora.'],
    ['Qué se midió', 'Abandono, clics erróneos, tiempo en pantalla y SUS.'],
    ['Qué mostró', 'Hubo alto abandono y muchos clics erróneos, en parte por funciones que el prototipo aún no tenía activas.'],
  ]],
];
const Titulo = ({ children, claro }) => <h2 className={`max-w-3xl text-3xl font-extrabold leading-tight md:text-5xl ${claro ? 'text-white' : 'text-[#0B4F3C]'}`}>{children}</h2>;

/* REVO: las pantallas primero; después, cómo se llegó a ellas. */
export default function Revo() {
  return (
    <main className="caso bg-[#F7FAF6] text-[#17322A]">
      <section className="relative overflow-hidden bg-[#0B6B50] text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 md:grid-cols-[1.1fr_1fr] md:py-24">
          <div>
            <h1 className="font-display text-6xl font-extrabold tracking-tight md:text-8xl">REVO</h1>
            <p className="mt-6 max-w-lg text-xl leading-relaxed text-[#E6F7EF] md:text-2xl">Una app que conecta a quien quiere reciclar con emprendedores que usan ese material.</p>
            <p className="mt-8 text-sm font-semibold text-[#C9F2DF]">Proyecto académico de bootcamp · equipo de cinco personas</p>
            <p className="mt-2 max-w-lg text-sm leading-relaxed text-[#E6F7EF]">Mi rol: pruebas de usabilidad moderadas en la etapa inicial y, después, el rediseño del prototipo.</p>
          </div>
          <div className="flex justify-center gap-4" aria-hidden="true">
            <img src={`${D}/proceso-1.webp`} alt="" className="mt-12 h-auto w-1/2 max-w-[230px] self-start rounded-[32px]" />
            <img src={`${D}/agenda-3.webp`} alt="" className="mb-12 h-auto w-1/2 max-w-[230px] self-start rounded-[32px]" />
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 md:grid-cols-[1.4fr_1fr] md:py-28">
        <div>
          <Titulo>Muchos quieren reciclar. Pocos saben cómo ni con quién.</Titulo>
          <p className="mt-6 text-lg leading-relaxed">Faltan información, redes y medios. Al mismo tiempo, hay emprendedores y recicladores que reutilizan residuos como materia prima y no tienen cómo llegar a esas personas.</p>
          <p className="mt-4 text-lg leading-relaxed">REVO une a ambos con puntos limpios, empresas y recolectores, y suma educación ambiental, campañas y recompensas.</p>
        </div>
        <img src={`${D}/contexto.webp`} alt="Manos sosteniendo tierra con una planta que brota" loading="lazy" className="w-full rounded-[40px] object-cover" />
      </section>

      <section id="prototipo" className="bg-white py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 md:grid-cols-[1fr_auto]">
          <div>
            <Titulo>Pruébalo tú</Titulo>
            <p className="mt-6 max-w-xl text-lg leading-relaxed">Recorre el prototipo como lo haría una persona con cartón acumulado en casa: regístrate, elige el material, filtra el mapa, contacta a un emprendedor y agenda el retiro.</p>
            <ul className="mt-6 max-w-xl list-disc space-y-2 pl-5 text-lg leading-relaxed">
              <li>Cada emprendedor abre su propio chat.</li>
              <li>Volver, cerrar y la barra inferior responden.</li>
              <li>Las transiciones indican si se avanza, se retrocede o se abre un aviso.</li>
            </ul>
            <a href={PROTOTIPO} target="_blank" rel="noopener noreferrer" className="mt-8 inline-block rounded-full bg-[#0B6B50] px-6 py-3 font-bold text-white hover:bg-[#0B4F3C]">Abrir en pantalla completa</a>
          </div>
          <iframe title="Prototipo interactivo de REVO" src={EMBED} loading="lazy" allowFullScreen className="mx-auto h-[720px] w-[360px] max-w-full rounded-[32px] border border-[#CFE6DA]" />
        </div>
      </section>

      <section className="bg-[#DFF3E7] py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6"><Titulo>El prototipo, flujo por flujo</Titulo></div>
        {FLUJOS.map(([t, d, k, caps]) => (
          <div key={k} className="mx-auto mt-16 max-w-6xl">
            <div className="px-6"><h3 className="text-2xl font-bold">{t}</h3><p className="mt-2 max-w-xl text-lg">{d}</p></div>
            <ul tabIndex={0} aria-label={`Pantallas: ${t}`} className="mt-8 flex gap-5 overflow-x-auto px-6 pb-4">
              {caps.map((c, i) => (
                <li key={i} className="w-[200px] shrink-0">
                  <img src={`${D}/${k}-${i + 1}.webp`} alt={`Pantalla de REVO: ${c}`} loading="lazy" className="w-full rounded-[24px]" />
                  <span className="mt-3 block text-center text-sm font-semibold">{c}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <Titulo>Antes de las pantallas, entender a las personas</Titulo>
        <div className="mt-12 grid items-start gap-6 md:grid-cols-6">
          <figure className="md:col-span-4"><Zoom src={`${D}/empatia.webp`} alt="Mapa de empatía de un usuario de Viña del Mar" className="rounded-3xl bg-white" /><figcaption className="mt-3 text-sm">Mapa de empatía</figcaption></figure>
          <figure className="md:col-span-2"><Zoom src={`${D}/journey.webp`} alt="Customer journey map de la app de reciclaje" className="rounded-3xl bg-white" /><figcaption className="mt-3 text-sm">Customer journey map</figcaption></figure>
          <figure className="md:col-span-6"><Zoom src={`${D}/canvas.webp`} alt="Value proposition canvas" className="rounded-3xl" /><figcaption className="mt-3 text-sm">Value proposition canvas</figcaption></figure>
        </div>
        <div className="mt-20 grid items-center gap-10 md:grid-cols-[1fr_1.4fr]">
          <div><h3 className="text-2xl font-bold md:text-3xl">Cinco apps bajo la lupa</h3><p className="mt-4 text-lg leading-relaxed">Como equipo comparamos Reciclapp, Cleanspot, Reapp, Airbnb y OLIO por funciones, heurísticas de Nielsen, accesibilidad y estilo. Airbnb y OLIO mostraron cómo resolver filtros, mapa y mensajería.</p></div>
          <Zoom src={`${D}/benchmark-1.webp`} alt="Tabla comparativa de funciones y heurísticas de cinco aplicaciones" className="rounded-3xl" />
        </div>
      </section>

      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <Titulo>Tres tareas que ordenan toda la app</Titulo>
          <div className="mt-12 space-y-12">
            {[['registro', 'Registrarse'], ['reciclaje', 'Reciclar un material'], ['compartir', 'Compartir una campaña']].map(([k, t]) => (
              <figure key={k}><figcaption className="mb-4 text-xl font-bold">{t}</figcaption><Zoom src={`${D}/flujo-${k}.webp`} alt={`Task flow: ${t}`} className="rounded-3xl bg-[#F8F8F8]" /></figure>
            ))}
          </div>
          <h3 className="mt-20 text-2xl font-bold md:text-3xl">Wireframes en mediana fidelidad</h3>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <Zoom src={`${D}/wireframes-1.webp`} alt="Wireframes de registro, onboarding y compartir en redes" className="rounded-3xl" />
            <Zoom src={`${D}/wireframes-2.webp`} alt="Wireframes de selección de material, mapa, filtros y contacto" className="rounded-3xl" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <Titulo>Cómo probamos: primero observar, después medir</Titulo>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {PRUEBAS.map(([t, sub, filas], i) => (
            <article key={t} className="rounded-3xl bg-white p-8">
              <p className="text-sm font-semibold text-[#0B6B50]">Ronda {i + 1} · {sub}</p>
              <h3 className="mt-2 text-2xl font-bold md:text-3xl">{t}</h3>
              <dl className="mt-6 space-y-5">
                {filas.map(([k, v]) => (
                  <div key={k}><dt className="text-sm font-bold text-[#0B4F3C]">{k}</dt><dd className="mt-1 text-lg leading-relaxed">{v}</dd></div>
                ))}
              </dl>
            </article>
          ))}
        </div>
        <p className="mt-8 max-w-2xl text-lg leading-relaxed">Lo que haríamos distinto: probar antes con un prototipo de wireframes, para corregir en pasos más pequeños.</p>
      </section>

      <section className="bg-[#0B4F3C] text-white">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <Titulo claro>Cinco personas bastaron para encontrar lo que fallaba</Titulo>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[#DDF3E8]">En las pruebas moderadas la app gustó, pero cuatro problemas de los filtros y el mapa impedían terminar la tarea.</p>
          <dl className="mt-12 grid gap-8 sm:grid-cols-3">
            {[['83,2', 'SUS: usabilidad del sistema'], ['5,8 de 7', 'SEQ: facilidad de cada tarea'], ['60 %', 'Tasa de éxito']].map(([n, t]) => (
              <div key={n} className="flex flex-col-reverse justify-end"><dt className="mt-2 text-[16px]">{t}</dt><dd className="text-5xl font-extrabold text-[#B9F27C] md:text-6xl">{n}</dd></div>
            ))}
          </dl>
          <ul className="mt-14 divide-y divide-white/20 border-y border-white/20">
            {HALLAZGOS.map(([s, p, r]) => (
              <li key={p} className="grid gap-3 py-6 md:grid-cols-[130px_1fr_1fr] md:gap-8">
                <span className={`h-fit w-fit rounded-full px-3 py-1 text-sm font-bold text-[#17322A] ${s === 3 ? 'bg-[#F7B27A]' : 'bg-[#A9CDF0]'}`}>Severidad {s}</span>
                <span className="text-lg font-bold">{p}</span>
                <span className="text-lg text-[#DDF3E8]">{r}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-[#C9F2DF]">Severidad de 0 a 4, donde 3 es un problema mayor que conviene corregir con prioridad.</p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <Titulo>Una segunda ronda, a distancia y con más personas</Titulo>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed">El equipo sumó pruebas no moderadas en Maze para medir las tareas de reciclar y compartir a mayor escala.</p>
        <dl className="mt-10 grid gap-8 sm:grid-cols-2">
          {[['31', 'participantes'], ['77,7', 'SUS, sobre el umbral de 68']].map(([n, t]) => (
            <div key={n} className="flex flex-col-reverse justify-end"><dt className="mt-2 text-[16px]">{t}</dt><dd className="text-5xl font-extrabold text-[#0B6B50] md:text-6xl">{n}</dd></div>
          ))}
        </dl>
        <ul className="mt-10 max-w-2xl list-disc space-y-2 pl-5 text-lg leading-relaxed">
          <li>Las personas presionaban botones antes que tarjetas.</li>
          <li>La activación de ubicación debía ofrecerse apenas se llegaba al mapa.</li>
          <li>Convenían botones que combinaran texto e ícono.</li>
        </ul>
        <h3 className="mt-20 text-2xl font-bold md:text-3xl">Una marca con voz propia</h3>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed">La identidad parte de dos arquetipos, el mago y el disidente: transformar lo que hoy no funciona. De ahí sale un tono directo, franco, positivo, cercano y joven, con Nunito como tipografía.</p>
      </section>

      <section className="bg-[#069C75] text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 pb-28 pt-20 md:grid-cols-2">
          <div><h2 className="text-3xl font-extrabold leading-tight md:text-5xl">Lo aprendido volvió al diseño</h2><p className="mt-5 text-xl font-medium leading-relaxed">La versión en alta fidelidad mejoró la jerarquía visual, la consistencia gráfica y la navegación entre pantallas.</p></div>
          <ul className="mx-auto grid w-full max-w-[440px] grid-cols-2 gap-5">
            {[['inicio-2', 'marca'], ['proceso-1', 'inicio'], ['proceso-4', 'mapa de emprendedores'], ['agenda-3', 'retiro agendado']].map(([k, t], i) => (
              <li key={k} className={i % 2 ? 'translate-y-8' : ''}><img src={`${D}/${k}.webp`} alt={`Pantalla final de REVO: ${t}`} loading="lazy" className="h-auto w-full rounded-[28px]" /></li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
