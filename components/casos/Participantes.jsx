import Zoom from './Zoom';

/* Sesiones moderadas de REVO. Las personas autorizaron publicar su nombre e imagen.
   Para mostrar una lámina, copiarla en public/casos/revo/pruebas/ y agregar su archivo en "laminas".
   Cada hallazgo: [flujo, severidad, qué pasó, recomendación] */
const SESIONES = [
  { nombre: 'Macarena Cuevas', laminas: [], hallazgos: [
    ['Reciclar', 3, 'Intentó cerrar los filtros y seguir en el mapa sin ellos, y usó el menú inferior para volver. No logró activar el filtro y no pudo avanzar.', 'Habilitar el menú y permitir continuar sin filtrar.'],
    ['Compartir', 1, 'Buscó otra campaña: no entendió que el banner del Día del Padre era la campaña y fue a buscar a Green Tickets.', 'Destacar con un título la campaña del momento.'],
  ] },
  { nombre: 'Abel Ramos', laminas: [], hallazgos: [
    ['Reciclar', 3, 'No quería dar acceso a su ubicación e intentó cerrar la ventana varias veces. La tarea quedó incompleta porque los filtros no funcionaron.', 'Permitir entrar al listado de recicladores sin activar la ubicación.'],
    ['Compartir', 1, 'Tocó el banner fuera del botón "Ver" y en la campaña hizo clic en el texto, no en el botón flotante.', 'Hacer clicable todo el banner y el texto.'],
  ] },
  { nombre: 'Catherine Sepúlveda', laminas: [], hallazgos: [
    ['Reciclar', 3, 'Eligió primero el lugar y después los filtros. No asoció el ícono de filtros y le costaron los botones y textos pequeños.', 'Mejorar el orden, la jerarquía, la iconografía y el tamaño de botones y texto.'],
    ['Compartir', 2, 'No completó la tarea porque faltaban interacciones activas y terminó tocando distintos botones.', 'Sintetizar la campaña y mejorar la arquitectura de la información.'],
  ] },
  { nombre: 'Claudia Campos', laminas: [], hallazgos: [
    ['Reciclar', 3, 'Buscó en el mapa en vez de tocar el botón de filtros y perdió tiempo sin saber qué hacer.', 'Agregar al botón de filtros un texto que indique su función.'],
    ['Reciclar', 3, 'Intentó deslizar el selector de distancia.', 'Hacer que el selector se pueda deslizar.'],
  ] },
  { nombre: 'Francisca Contreras', laminas: [], hallazgos: [
    ['Reciclar', 2, 'Intentó activar la ubicación desde la barra inferior en vez del mapa desactivado, pero terminó la tarea.', 'Evitar elementos parecidos en una pantalla y explicar cuándo hay que actuar.'],
    ['Compartir', 0, 'Reconoció la campaña de forma intuitiva y resolvió la tarea rápido.', 'Etiquetar mejor los elementos gráficos.'],
  ] },
];
const COLOR = (s) => (s === 3 ? 'bg-[#F7B27A]' : s === 0 ? 'bg-[#B9E5C9]' : 'bg-[#A9CDF0]');

export default function Participantes() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20 md:py-28">
      <h2 className="max-w-3xl text-3xl font-extrabold leading-tight text-[#0B4F3C] md:text-5xl">Las sesiones moderadas, persona por persona</h2>
      <div className="mt-12 space-y-6">
        {SESIONES.map(({ nombre, laminas, hallazgos }, i) => (
          <article key={nombre} className="rounded-3xl bg-white p-6 md:p-8">
            <p className="text-sm font-semibold text-[#0B6B50]">Participante {i + 1}</p>
            <h3 className="mt-1 text-2xl font-bold">{nombre}</h3>
            {laminas.length > 0 && (
              <div className="mt-6 grid gap-4 md:grid-cols-2">
                {laminas.map((f) => <Zoom key={f} src={`/casos/revo/pruebas/${f}`} alt={`Prueba moderada con ${nombre}`} className="rounded-2xl" />)}
              </div>
            )}
            <ul className="mt-6 divide-y divide-[#E3EBE6]">
              {hallazgos.map(([flujo, s, que, rec]) => (
                <li key={que} className="grid gap-3 py-5 md:grid-cols-[150px_1.2fr_1fr] md:gap-8">
                  <div><p className="font-bold">{flujo}</p><span className={`mt-2 inline-block rounded-full px-3 py-1 text-sm font-bold text-[#17322A] ${COLOR(s)}`}>Severidad {s}</span></div>
                  <p className="leading-relaxed">{que}</p>
                  <p className="leading-relaxed"><span className="block text-sm font-bold text-[#0B4F3C]">Recomendación</span>{rec}</p>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
