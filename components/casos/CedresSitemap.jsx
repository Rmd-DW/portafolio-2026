/* Mapa del sitio de CEDRES como esquema tipo FigJam: orden del inicio, navegación, pop-ups y vistas de detalle. */
const INICIO = [['Hero'], ['Noticias', 'y eventos'], ['Red', 'internacional'], ['Proyectos'], ['Notas de', 'opinión'], ['Contacto']];

const RAMAS = [
  { t: 'Quiénes somos', hijos: [['Equipo', [['popup', 'Perfil: bio y enlaces']]]] },
  { t: 'Nuestro trabajo', hijos: [
    ['Investigación', [['pagina', 'Ficha de proyecto']]],
    ['Notas de opinión', [['pagina', 'Nota']]],
    ['Publicaciones', [['filtro', 'Tipo, año y autor'], ['externo', 'DOI o PDF']]],
  ] },
  { t: 'Noticias y eventos', hijos: [
    ['Noticias', [['pagina', 'Noticia']]],
    ['Eventos', [['pagina', 'Ficha de evento']]],
    ['Registro 2022–2026', [['filtro', 'Año y tipo'], ['externo', 'Fuente original']]],
  ] },
  { t: 'Contacto', hijos: [['Formulario', [['externo', 'Correo del visitante']]]] },
];

const TIPOS = {
  pagina: { n: 'Página', fill: '#C2E5FF', stroke: '#3DADFF' },
  popup: { n: 'Pop-up', fill: '#E4CCFF', stroke: '#9747FF' },
  filtro: { n: 'Filtros', fill: '#CDF4D3', stroke: '#66D575' },
  externo: { n: 'Externo', fill: '#FFFFFF', stroke: '#757575', dash: '5 4' },
};

const LINEA = '#757575';
const colX = (i) => 40 + i * 285;

function Nodo({ x, y, w, h, fill, stroke, dash, color = '#1E1E1E', size = 15, peso = 600, lineas }) {
  const alto = size + 3;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="8" fill={fill} stroke={stroke} strokeWidth="2" strokeDasharray={dash} />
      <text x={x + w / 2} y={y + h / 2 - ((lineas.length - 1) * alto) / 2} textAnchor="middle" dominantBaseline="central" fontSize={size} fontWeight={peso} fill={color}>
        {lineas.map((l, i) => <tspan key={l} x={x + w / 2} dy={i ? alto : 0}>{l}</tspan>)}
      </text>
    </g>
  );
}

const Flecha = ({ d }) => <path d={d} fill="none" stroke={LINEA} strokeWidth="2" strokeLinejoin="round" markerEnd="url(#punta)" />;

function Rama({ rama, x, y }) {
  let cursor = y + 80;
  const piezas = rama.hijos.map(([nombre, detalles]) => {
    const yHijo = cursor;
    cursor += 60;
    const hojas = detalles.map(([tipo, texto]) => {
      const t = TIPOS[tipo];
      const yHoja = cursor;
      cursor += 66;
      return (
        <g key={texto}>
          <Flecha d={`M${x + 50} ${yHijo + 44} V${yHoja + 26} H${x + 66}`} />
          <rect x={x + 70} y={yHoja} width="180" height="52" rx={tipo === 'popup' ? 26 : 8} fill={t.fill} stroke={t.stroke} strokeWidth="2" strokeDasharray={t.dash} />
          <text x={x + 160} y={yHoja + 18} textAnchor="middle" dominantBaseline="central" fontSize="10" fontWeight="700" letterSpacing="1" fill="#4D4D4D">{t.n.toUpperCase()}</text>
          <text x={x + 160} y={yHoja + 36} textAnchor="middle" dominantBaseline="central" fontSize="13" fill="#1E1E1E">{texto}</text>
        </g>
      );
    });
    cursor += 16;
    return { yHijo, el: (
      <g key={nombre}>
        <Flecha d={`M${x + 16} ${y + 52} V${yHijo + 22} H${x + 30}`} />
        <Nodo x={x + 34} y={yHijo} w={190} h={44} fill="#FFFFFF" stroke="#1E1E1E" lineas={[nombre]} />
        {hojas}
      </g>
    ) };
  });
  return (
    <g>
      {piezas.map((p) => p.el)}
      <Nodo x={x} y={y} w={224} h={52} fill="#003058" stroke="#003058" color="#FFFFFF" lineas={[rama.t]} />
    </g>
  );
}

export default function CedresSitemap() {
  return (
    <figure className="mt-12">
      <div className="overflow-x-auto rounded-2xl border border-[#DBE3EB] bg-[#F5F5F5]">
        <svg viewBox="0 0 1180 980" className="block h-auto w-full min-w-[900px]" role="img" aria-labelledby="sm-titulo sm-desc">
          <title id="sm-titulo">Mapa del sitio de CEDRES</title>
          <desc id="sm-desc">
            Orden del inicio: hero, noticias y eventos, red internacional, proyectos, notas de opinión y contacto. Quiénes somos lleva a Equipo, con perfiles en pop-up. Nuestro trabajo tiene Investigación, Notas de opinión y Publicaciones. Noticias y eventos tiene noticias, eventos y registro de actividades. Contacto tiene un formulario.
          </desc>
          <defs>
            <pattern id="puntos" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.3" fill="#D5D5D5" /></pattern>
            <marker id="punta" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill={LINEA} /></marker>
          </defs>
          <rect width="1180" height="980" fill="url(#puntos)" />

          {/* Sección: orden del inicio */}
          <text x="40" y="32" fontSize="14" fontWeight="700" fill="#4D4D4D">Orden del inicio</text>
          <rect x="30" y="44" width="1120" height="108" rx="12" fill="#FFFFFF" fillOpacity="0.7" stroke="#B3B3B3" strokeWidth="1.5" />
          {INICIO.map((lineas, i) => (
            <g key={lineas.join(' ')}>
              <Nodo x={52 + i * 184} y={68} w={148} h={60} fill="#FFECBD" stroke="#FFC943" size={14} lineas={lineas} />
              {i < INICIO.length - 1 && <Flecha d={`M${52 + i * 184 + 150} 98 h28`} />}
              <circle cx={52 + i * 184} cy="68" r="11" fill="#1E1E1E" />
              <text x={52 + i * 184} y="68" textAnchor="middle" dominantBaseline="central" fontSize="12" fontWeight="700" fill="#FFFFFF">{i + 1}</text>
            </g>
          ))}

          {/* Navegación */}
          <Flecha d="M590 152 V188" />
          <Nodo x={490} y={192} w={200} h={56} fill="#2B5FB8" stroke="#2B5FB8" color="#FFFFFF" size={18} peso={700} lineas={['Inicio']} />
          {RAMAS.map((r, i) => <Flecha key={r.t} d={`M590 248 V276 H${colX(i) + 112} V298`} />)}
          {RAMAS.map((r, i) => <Rama key={r.t} rama={r} x={colX(i)} y={302} />)}

          {/* Nota adhesiva */}
          <g transform="translate(905 700) rotate(-2)">
            <rect x="4" y="6" width="210" height="170" fill="#000000" opacity="0.08" />
            <rect width="210" height="170" fill="#FFE299" />
            <text x="18" y="32" fontSize="14" fontWeight="700" fill="#1E1E1E">En todas las pantallas</text>
            {['Cabecera fija', 'Menú lateral en móvil', 'Versión en inglés', 'Redes sociales', 'Página 404'].map((l, i) => (
              <text key={l} x="18" y={62 + i * 23} fontSize="13" fill="#1E1E1E">• {l}</text>
            ))}
          </g>
        </svg>
      </div>
      <figcaption className="mt-3 text-sm text-[#5B6B7B] md:hidden">Desliza para ver el mapa completo.</figcaption>
    </figure>
  );
}
