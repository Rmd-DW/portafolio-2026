/* Benchmark de REVO como tabla real. Cada letra es una app, en el orden de APPS:
   S = destaca, C = cumple, M = cumple a medias, N = no cumple. */
const APPS = ['Reciclapp', 'Cleanspot', 'Reapp', 'Airbnb', 'OLIO'];
const NIVEL = {
  S: ['★', 'Destaca', 'bg-[#1F5FA8] text-white'],
  C: ['●', 'Cumple', 'bg-[#0B6B50] text-white'],
  M: ['◐', 'A medias', 'bg-[#FBE3A2] text-[#6B4E00]'],
  N: ['–', 'No cumple', 'bg-[#EEF1EF] text-[#5B6B64]'],
};
const GRUPOS = [
  ['Funcionalidades', [
    ['Búsqueda', 'NCNSC'], ['Filtros', 'NCMSC'], ['Mapa', 'NCCCC'], ['Geolocalización', 'NCCSC'],
    ['Chat de mensajería', 'NNNCC'], ['Contenido educativo, videos e imágenes', 'MNMCC'], ['Compartir información', 'CNNCC'],
    ['Calendarización', 'CNCCN'], ['Alarmas', 'CNNCN'], ['Valoraciones', 'NNNCS'], ['Trazabilidad', 'NNNNN'], ['Huella de carbono', 'NCNNC'],
  ]],
  ['Heurísticas de Nielsen', [
    ['Visibilidad del estado del sistema', 'NNMCM'], ['Relación con el mundo real', 'CCCCC'], ['Control y libertad del usuario', 'NCNCC'],
    ['Consistencia y estándares', 'CCCCC'], ['Reconocer antes que recordar', 'CMMMC'], ['Prevención de errores', 'NNCMC'],
    ['Flexibilidad y eficiencia', 'NNNNC'], ['Diseño estético y minimalista', 'CMMCC'], ['Ayuda ante errores', 'MMNCC'], ['Ayuda y documentación', 'CMMMC'],
  ]],
  ['Estilo y tendencias 2021', [
    ['Realidad aumentada o virtual', 'NNNNN'], ['Personalización avanzada', 'NNNCN'], ['Experiencias 3D', 'NNNNN'],
    ['Interacciones animadas', 'NMNNM'], ['Física y texturas realistas', 'NNNNN'], ['Singularidad', 'NNNMM'],
    ['Ilustraciones únicas', 'NNMNM'], ['Simplificación de la experiencia', 'NMMMM'], ['Modo oscuro', 'NNNNN'], ['Consistencia de íconos', 'MCMMM'],
  ]],
  ['Accesibilidad', [
    ['Interfaz de voz', 'NNNNN'], ['Contraste', 'MCMCC'], ['Tamaño del texto', 'MCNMC'], ['Idioma', 'NNNSN'],
  ]],
  ['Otros', [
    ['Minitour de incorporación', 'NNNNC'], ['Uso sin iniciar sesión', 'NMNNN'], ['Soporte técnico', 'NNNCM'], ['Buscador', 'NMCSC'],
    ['Canales de comunicación', 'NNCCC'], ['Chat', 'NNNCC'], ['Sin publicidad', 'NNNNC'], ['Rapidez de respuesta e ingreso', 'CMNCC'],
  ]],
];
const FILAS = GRUPOS.flatMap(([, f]) => f);
const logrados = (filas, i) => filas.filter(([, v]) => v[i] === 'C' || v[i] === 'S').length;

const Marca = ({ v }) => (
  <span title={NIVEL[v][1]} className={`inline-flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold ${NIVEL[v][2]}`}>
    <span aria-hidden="true">{NIVEL[v][0]}</span><span className="sr-only">{NIVEL[v][1]}</span>
  </span>
);

export default function Benchmark() {
  return (
    <div className="mt-10">
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-5">
        {APPS.map((a, i) => (
          <li key={a} className="rounded-2xl bg-white p-4">
            <p className="font-bold">{a}</p>
            <p className="mt-2 text-3xl font-extrabold text-[#0B6B50]">{logrados(FILAS, i)}<span className="text-base font-semibold text-[#5B6B64]"> de {FILAS.length}</span></p>
            <div className="mt-2 h-2 rounded-full bg-[#DFF3E7]"><div className="h-2 rounded-full bg-[#0B6B50]" style={{ width: `${(logrados(FILAS, i) / FILAS.length) * 100}%` }} /></div>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-sm">Criterios que cada app cumple o en los que destaca.</p>

      <ul className="mt-8 flex flex-wrap gap-5 text-sm">
        {Object.keys(NIVEL).map((v) => <li key={v} className="flex items-center gap-2"><Marca v={v} /><span aria-hidden="true">{NIVEL[v][1]}</span></li>)}
      </ul>

      <div className="mt-6 space-y-3">
        {GRUPOS.map(([g, filas], n) => (
          <details key={g} open={n === 0} className="rounded-2xl bg-white">
            <summary className="cursor-pointer px-5 py-4 text-lg font-bold">{g} <span className="text-sm font-semibold text-[#5B6B64]">· {filas.length} criterios</span></summary>
            <div className="overflow-x-auto px-2 pb-3">
              <table className="w-full min-w-[640px] table-fixed border-collapse text-left">
                <caption className="sr-only">{g}: comparación de cinco aplicaciones</caption>
                <thead>
                  <tr className="border-b-2 border-[#0B6B50] text-sm">
                    <th scope="col" className="w-[34%] px-3 py-2">Criterio</th>
                    {APPS.map((a) => <th key={a} scope="col" className="px-1 py-2 text-center">{a}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {filas.map(([c, v]) => (
                    <tr key={c} className="border-b border-[#E3EBE6] last:border-0 hover:bg-[#F1F8F3]">
                      <th scope="row" className="px-3 py-2 font-medium">{c}</th>
                      {APPS.map((a, i) => <td key={a} className="px-1 py-2 text-center"><Marca v={v[i]} /></td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </details>
        ))}
      </div>
    </div>
  );
}
