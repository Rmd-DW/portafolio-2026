import Zoom from './Zoom';

const D = '/casos/plansat';
const V = '#520DC2';
const FUNCIONES = [
  ['Visualización geoespacial', 'Mapa interactivo con la distribución de incendios y áreas afectadas.'],
  ['Frecuencia e intensidad', 'Seguimiento por comuna y período.'],
  ['Análisis temporal', 'Comparación de datos históricos para reconocer patrones y tendencias.'],
  ['Reportes', 'Datos descargables para la toma de decisiones.'],
];
const MEJORAS = [
  ['Algunos filtros no respondían como se esperaba', 'No todos estaban activos en la maqueta', 'Activar todos los filtros'],
  ['No quedaba claro qué datos se cargaban tras filtrar', 'Faltaba retroalimentación visual', 'Mensajes como “Mostrando datos de 2017 para Chillán” y animación de carga'],
  ['No se entendía de inmediato cómo usar el mapa', 'El mapa no daba señales de interacción', 'Tooltip inicial y sombreado al pasar el cursor'],
];
const H2 = ({ children }) => <h2 className="max-w-3xl text-3xl font-bold leading-tight text-[#520DC2] md:text-4xl">{children}</h2>;

/* PLANSAT: la investigación y lo que enseñó la prueba son el centro. */
export default function Plansat() {
  return (
    <main className="caso bg-white text-[#1B1630]">
      <section className="bg-[#2C0A73] text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 md:grid-cols-2 md:py-24">
          <div>
            <h1 className="font-display text-5xl font-extrabold tracking-tight md:text-6xl">PLANSAT</h1>
            <p className="mt-6 text-xl leading-relaxed text-[#EDE6FF]">
              Una plataforma abierta para comprender, analizar y actuar frente a los incendios en la Región de Ñuble.
            </p>
            <dl className="mt-10 grid gap-5 text-sm sm:grid-cols-2">
              <div><dt className="text-[#C3B2FF]">Impulsado por</dt><dd className="mt-1 font-semibold">Facultad de Ciencias, Universidad de Valparaíso. Proyecto presentado a ANID</dd></div>
              <div><dt className="text-[#C3B2FF]">Mi rol</dt><dd className="mt-1 font-semibold">Diseño y dirección de la implementación front-end</dd></div>
              <div><dt className="text-[#C3B2FF]">Período</dt><dd className="mt-1 font-semibold">Fines de 2024 a 2025</dd></div>
              <div><dt className="text-[#C3B2FF]">Etapa</dt><dd className="mt-1 font-semibold">MVP escalable</dd></div>
            </dl>
          </div>
          <img src={`${D}/dashboard.webp`} alt="Dashboard de PLANSAT con el mapa de frecuencia de incendios por comuna" className="w-full rounded-2xl" />
        </div>
      </section>

      <section className="grid md:grid-cols-2">
        <img src={`${D}/contexto.webp`} alt="Incendio forestal de noche, teñido de violeta, con el símbolo de PLANSAT" loading="lazy" className="h-full max-h-[640px] w-full object-cover" />
        <div className="flex flex-col justify-center px-6 py-16 md:px-14">
          <H2>Los datos existían, pero no se podían leer</H2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed">
            Los incendios en Ñuble han aumentado de forma sostenida. Hay registros y estudios técnicos, pero están dispersos, son poco accesibles y difíciles de interpretar para quien no es especialista.
          </p>
          <p className="mt-4 max-w-xl text-lg leading-relaxed">
            El desafío fue reunir datos históricos y proyectados, y mostrarlos junto al cambio de uso de suelo y la recuperación del bosque nativo.
          </p>
        </div>
      </section>

      <section className="bg-[#F2F1FC]">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <H2>Carlos investiga incendios y pierde horas ordenando información</H2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed">
            Los usuarios son investigadores, tomadores de decisión, servicios públicos y ciudadanía interesada. Esta persona resume lo que necesitan.
          </p>
          <div className="mt-12 grid items-start gap-8 lg:grid-cols-[1.3fr_1fr]">
            <Zoom src={`${D}/persona.webp`} alt="User persona: Carlos Valdés, investigador en ecología y cambio climático" className="rounded-2xl" />
            <Zoom src={`${D}/empatia.webp`} alt="Mapa de empatía de Carlos Valdés" className="rounded-2xl" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <H2>Un camino corto hasta el mapa</H2>
        <div className="mt-12 grid items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
          <Zoom src={`${D}/sitemap.webp`} alt="Sitemap: inicio, landing, dashboard y sus tres ramas de análisis, mapa y reportes" className="rounded-2xl" />
          <ul className="divide-y divide-[#520DC2]/20">
            {FUNCIONES.map(([t, d]) => (
              <li key={t} className="py-5"><h3 className="text-lg font-bold">{t}</h3><p className="mt-1 text-[16px] leading-relaxed text-[#4A4460]">{d}</p></li>
            ))}
          </ul>
        </div>
        <figure className="mt-14">
          <Zoom src={`${D}/flujo.webp`} alt="Flujo principal desde la landing hasta las vistas de frecuencia e intensidad" className="rounded-2xl" />
          <figcaption className="mt-3 text-sm text-[#5B5573]">Flujo principal: desde la landing a las vistas de frecuencia e intensidad</figcaption>
        </figure>
      </section>

      <section className="bg-[#2C0A73] text-white">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <h2 className="max-w-3xl text-3xl font-bold leading-tight md:text-4xl">Bosque, fuego y territorio en una identidad</h2>
          <Zoom src={`${D}/moodboard.webp`} alt="Moodboard visual con bosque, fuego, mapa de Ñuble y paletas violeta y ámbar" className="mt-10 rounded-2xl" />
          <div className="mt-8 grid gap-6 md:grid-cols-[1.2fr_2fr]">
            <div className="grid place-items-center rounded-2xl bg-[#FCFCFC] p-4"><img src={`${D}/logo.webp`} alt="Logotipo e isotipo de PLANSAT" loading="lazy" className="w-full" /></div>
            <div className="grid grid-cols-2 overflow-hidden rounded-2xl sm:grid-cols-4">
              {[[V, 'Primario', '#fff'], ['#F8B947', 'Secundario', '#1B1630'], ['#E5E3EE', 'Fondo', '#1B1630'], ['#727272', 'Gris', '#fff']].map(([h, n, c]) => (
                <div key={h} style={{ background: h, color: c }} className="flex min-h-[110px] flex-col justify-end p-4 text-sm"><b>{n}</b>{h}</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <H2>Las pantallas del MVP</H2>
        <div className="mt-12 grid items-start gap-8 md:grid-cols-3">
          {[['landing', 'Landing informativa'], ['frecuencia', 'Vista de frecuencia por comuna'], ['intensidad', 'Vista de intensidad']].map(([k, t]) => (
            <figure key={k}>
              <Zoom src={`${D}/pantalla-${k}.webp`} alt={`Pantalla de PLANSAT: ${t}`} className="rounded-xl border border-[#520DC2]/20" />
              <figcaption className="mt-3 text-sm font-semibold">{t}</figcaption>
            </figure>
          ))}
        </div>
        <Zoom src={`${D}/landing.webp`} alt="Landing de PLANSAT en perspectiva" className="mt-14 rounded-2xl" />
      </section>

      <section className="bg-[#F2F1FC]">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <H2>La prueba mostró que el mapa se entendía, pero los filtros no</H2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed">
            Probé el prototipo en Maze con 17 respuestas. Les pareció fácil de usar, pero al completar las tareas aparecieron los problemas que había que resolver.
          </p>
          <dl className="mt-12 grid gap-8 border-y border-[#520DC2]/25 py-10 sm:grid-cols-3">
            {[['8 de 10', 'Facilidad de uso percibida, en promedio (12 respuestas)'], ['38,5 %', 'Logró filtrar la frecuencia por año y comuna (13 respuestas)'], ['50 %', 'Logró revisar la vista de intensidad completa (12 respuestas)']].map(([n, t]) => (
              <div key={n} className="flex flex-col-reverse justify-end"><dt className="mt-2 text-[16px] leading-snug">{t}</dt><dd className="text-4xl font-extrabold text-[#520DC2] md:text-5xl">{n}</dd></div>
            ))}
          </dl>
          <div className="mt-12 grid items-start gap-8 md:grid-cols-2">
            <figure><Zoom src={`${D}/maze-mapa-1.webp`} alt="Mapa de calor: los clics caen en el mapa antes que en los filtros" className="rounded-xl" /><figcaption className="mt-3 text-[16px]">Las personas hacían clic en el mapa antes que en los filtros.</figcaption></figure>
            <figure><Zoom src={`${D}/maze-ruta.webp`} alt="Rutas de navegación registradas en Maze, con éxito en verde y abandono en rojo" className="rounded-xl bg-white" /><figcaption className="mt-3 text-[16px]">Rutas registradas en Maze: en verde las completadas, en rojo los abandonos.</figcaption></figure>
          </div>
          <h3 className="mt-16 text-2xl font-bold">Qué cambiar a partir de la prueba</h3>
          <div className="mt-6 overflow-x-auto rounded-2xl bg-white">
            <table className="w-full min-w-[680px] text-left text-[16px]">
              <thead className="bg-[#DCCBFF]"><tr>{['Problema detectado', 'Causa posible', 'Mejora propuesta'].map((h) => <th key={h} scope="col" className="p-5 font-bold">{h}</th>)}</tr></thead>
              <tbody>{MEJORAS.map((f) => <tr key={f[0]} className="border-t border-[#520DC2]/15">{f.map((c) => <td key={c} className="p-5 align-top leading-relaxed">{c}</td>)}</tr>)}</tbody>
            </table>
          </div>
        </div>
      </section>
    </main>
  );
}
