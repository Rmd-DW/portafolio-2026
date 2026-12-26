import Zoom from './Zoom';
import Benchmark from './Benchmark';
import ProcesoRevo from './ProcesoRevo';

const D = '/casos/revo';
const PROTOTIPO = 'https://www.figma.com/proto/w8PfseLySXzT4QqEdZbK5M/REVO?node-id=565-6703&starting-point-node-id=565%3A6703&scaling=scale-down';
const EMBED = 'https://embed.figma.com/proto/w8PfseLySXzT4QqEdZbK5M/REVO?node-id=565-6703&starting-point-node-id=565%3A6703&scaling=scale-down&embed-host=portafolio';
const FLUJOS = [
  ['Primeros pasos', 'Splash y minitour para entender la app antes de empezar.', 'inicio', ['Splash', 'Marca', 'Bienvenida', 'Ordena', 'Vamos']],
  ['Encontrar a quién le sirve', 'Se elige el material, se filtra en el mapa y se ve el detalle del emprendedor.', 'proceso', ['Home', 'Material', 'Filtros', 'Emprendedor en el mapa', 'Detalle']],
  ['Coordinar el retiro', 'Contacto directo, mensajes y confirmación del agendamiento.', 'agenda', ['Contacto', 'Mensajes', 'Retiro agendado', 'Retiro agendado, alternativa']],
  ['Difundir y ganar', 'Compartir una campaña en redes entrega Greenpoints.', 'campana', ['Home', 'Campaña', 'Greenpoint']],
];
const Titulo = ({ children, claro }) => <h2 className={`max-w-3xl text-3xl font-extrabold leading-tight md:text-5xl ${claro ? 'text-white' : 'text-[#0B4F3C]'}`}>{children}</h2>;

/* REVO: las pantallas primero; después, cómo se llegó a ellas. */
export default function Revo() {
  return (
    <main className="caso bg-[#F7FAF6] text-[#17322A]">
      <section>
        <h1 className="sr-only">REVO</h1>
        <img src={`${D}/hero.webp`} alt="REVO, aplicación de reciclaje que conecta usuarios con emprendedores" width="1248" height="702" className="block w-full md:max-h-[78vh] md:object-cover" />
        <div className="bg-[#0B6B50] text-white">
          <div className="mx-auto grid max-w-6xl gap-4 px-6 py-8 md:grid-cols-2 md:gap-12">
            <p className="font-semibold">Proyecto académico de bootcamp · equipo de cinco personas</p>
            <p className="leading-relaxed text-[#E6F7EF]">En el equipo hice las pruebas de usabilidad moderadas. Terminado el bootcamp, rediseñé el prototipo por mi cuenta.</p>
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

      <ProcesoRevo />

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
        <div className="mt-20">
          <h3 className="text-2xl font-bold md:text-3xl">Cinco apps bajo la lupa</h3>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed">Como equipo comparamos Reciclapp, Cleanspot, Reapp, Airbnb y OLIO. Airbnb y OLIO mostraron cómo resolver filtros, mapa y mensajería; ninguna ofrecía trazabilidad.</p>
          <Benchmark />
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl space-y-4 px-6">
          <details className="rounded-2xl border border-[#CFE6DA]">
            <summary className="cursor-pointer px-6 py-5 text-xl font-bold">Ver los tres flujos de tareas</summary>
            <div className="space-y-10 px-6 pb-6">
              {[['registro', 'Registrarse'], ['reciclaje', 'Reciclar un material'], ['compartir', 'Compartir una campaña']].map(([k, t]) => (
                <figure key={k}><figcaption className="mb-4 font-bold">{t}</figcaption><Zoom src={`${D}/flujo-${k}.webp`} alt={`Task flow: ${t}`} className="rounded-3xl bg-[#F8F8F8]" /></figure>
              ))}
            </div>
          </details>
          <details className="rounded-2xl border border-[#CFE6DA]">
            <summary className="cursor-pointer px-6 py-5 text-xl font-bold">Ver los wireframes en mediana fidelidad</summary>
            <div className="grid gap-6 px-6 pb-6 md:grid-cols-2">
              <Zoom src={`${D}/wireframes-1.webp`} alt="Wireframes de registro, onboarding y compartir en redes" className="rounded-3xl" />
              <Zoom src={`${D}/wireframes-2.webp`} alt="Wireframes de selección de material, mapa, filtros y contacto" className="rounded-3xl" />
            </div>
          </details>
          <div className="pt-12">
            <h3 className="text-2xl font-bold md:text-3xl">Una marca con voz propia</h3>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed">La identidad parte de dos arquetipos, el mago y el disidente: transformar lo que hoy no funciona. De ahí sale un tono directo, franco, positivo, cercano y joven, con Nunito como tipografía.</p>
          </div>
        </div>
      </section>

      <section className="bg-[#069C75] text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 pb-28 pt-20 md:grid-cols-2">
          <div><h2 className="text-3xl font-extrabold leading-tight md:text-5xl">Lo aprendido volvió al diseño</h2><p className="mt-5 text-xl font-medium leading-relaxed">Mi rediseño, hecho por cuenta propia, mejoró la jerarquía visual, la consistencia gráfica y la navegación entre pantallas.</p></div>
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
