/* Filtros de la sección Proyectos. Cada proyecto indica los suyos en `tipos`. */
export const FILTROS = [
  ['todos', 'Todos'],
  ['web', 'Web'],
  ['app', 'App'],
  ['academico', 'Proyecto académico'],
];

const C = '/casos';

/* El orden define la jerarquía en la landing: el primero es el destacado,
   los dos siguientes son secundarios y el resto completa la grilla.
   `visual` arma la portada con pantallas reales de cada producto.
   `dimensiones` indica qué órbitas del sistema de marca toca cada proyecto. */
export const PROJECTS_DATA = [
  {
    id: 'project-6',
    slug: 'anato',
    dimensiones: ['diseno', 'educacion'],
    tipos: ['app', 'academico'],
    title: 'ANATO',
    categoria: 'App móvil · Proyecto de título',
    subtitle: 'App gamificada para aprender anatomía',
    description:
      'Miles de términos nuevos y un cuerpo que no es plano. Investigué con estudiantes y docentes y diseñé una app con lecciones, atlas interactivo y desafíos, probada con 24 personas.',
    rol: 'Investigación, identidad, UX/UI, prototipo y testeo',
    image: `${C}/anato/cubierta.webp`,
    visual: { tipo: 'moviles', fondo: 'linear-gradient(140deg, #17124F 0%, #3A2BB0 55%, #6A4DF0 100%)', pantallas: [`${C}/anato/modulo.webp`, `${C}/anato/home.webp`, `${C}/anato/reto.webp`] },
    tags: ['UX RESEARCH', 'APP MÓVIL', 'GAMIFICACIÓN'],
  },
  {
    id: 'project-5',
    slug: 'appano',
    dimensiones: ['diseno', 'tecnologia'],
    tipos: ['app'],
    title: 'APPAÑO',
    categoria: 'App móvil',
    subtitle: 'App para reportar violencia de género',
    description:
      'Reportar algo así no puede ser un trámite más. Diseñé y programé en React Native una app para reportar, encontrar ayuda e informarse, con la seguridad de la usuaria primero.',
    rol: 'Diseño UX/UI y desarrollo front-end',
    image: `${C}/appano/cubierta.webp`,
    visual: { tipo: 'moviles', fondo: 'linear-gradient(140deg, #E9DDF7 0%, #F6DCE6 50%, #FBE3D2 100%)', pantallas: [`${C}/appano/reportar.webp`, `${C}/appano/bienvenida.webp`, `${C}/appano/ayuda.webp`] },
    tags: ['APP MÓVIL', 'UX/UI', 'REACT NATIVE'],
  },
  {
    id: 'project-4',
    slug: 'cedres',
    dimensiones: ['diseno', 'tecnologia'],
    tipos: ['web'],
    title: 'CEDRES UV',
    categoria: 'Marca y sitio web',
    subtitle: 'Identidad y sitio web institucional',
    description:
      'Una marca creada desde cero y un sitio bilingüe en Joomla para el Centro de Derecho, Regulación y Economía Sustentable de la U. de Valparaíso.',
    rol: 'Identidad, diseño UX/UI e implementación en Joomla',
    image: `${C}/cedres/cubierta.webp`,
    visual: { tipo: 'web', fondo: 'linear-gradient(140deg, #EAF2FC 0%, #A9CBF0 60%, #5C96D6 100%)', web: `${C}/cedres/tarjeta.webp`, movil: `${C}/cedres/movil-inicio.webp` },
    tags: ['BRANDING', 'UI', 'JOOMLA'],
  },
  {
    id: 'project-2',
    slug: 'plansat',
    dimensiones: ['diseno', 'tecnologia'],
    tipos: ['web'],
    title: 'PLANSAT',
    categoria: 'Plataforma de datos',
    subtitle: 'Datos de incendios forestales en Ñuble',
    description:
      'Los datos de incendios existían, pero no se podían leer. Diseñé una plataforma abierta para explorarlos, para la Facultad de Ciencias de la U. de Valparaíso, y la validé en Maze.',
    rol: 'Diseño y dirección de la implementación front-end',
    image: `${C}/plansat/cubierta.webp`,
    visual: { tipo: 'imagen', fondo: '#F2F0F7', src: `${C}/plansat/tarjeta.webp` },
    tags: ['UX RESEARCH', 'DASHBOARD', 'MAZE'],
  },
  {
    id: 'project-7',
    slug: 'fave',
    dimensiones: ['diseno', 'tecnologia'],
    tipos: ['web'],
    title: 'FAVE CHILE',
    categoria: 'Plataforma web · En desarrollo',
    subtitle: 'Mapa de prioridades de conservación',
    description:
      'Datos científicos que sirvan para planificar: una plataforma que ayuda a decidir qué zonas de vegetación xerofítica proteger primero.',
    rol: 'Diseño de producto, marca y front-end',
    image: `${C}/fave/cubierta.webp`,
    visual: { tipo: 'web', fondo: 'linear-gradient(140deg, #6E8A45 0%, #4A6530 60%, #2F4520 100%)', web: `${C}/fave/mapa.webp`, movil: `${C}/fave/movil-inicio.webp` },
    tags: ['BRANDING', 'UX/UI', 'BOOTSTRAP'],
  },
  {
    id: 'project-1',
    slug: 'ion-chile',
    dimensiones: ['diseno', 'tecnologia'],
    tipos: ['web'],
    title: 'ION CHILE',
    categoria: 'Marca y landing page',
    subtitle: 'Marca y landing page corporativa',
    description:
      'Identidad visual, diseño y front-end de la landing de una empresa de equipamiento de defensa: primero la estructura, después la imagen.',
    rol: 'Identidad visual, layout y front-end',
    image: `${C}/ion-chile/cubierta.webp`,
    visual: { tipo: 'imagen', fondo: '#15171B', src: `${C}/ion-chile/tarjeta.webp` },
    tags: ['BRANDING', 'UI', 'FRONT-END'],
  },
  {
    id: 'project-3',
    slug: 'revo',
    dimensiones: ['diseno'],
    tipos: ['app', 'academico'],
    title: 'REVO APP',
    categoria: 'App móvil · Bootcamp',
    subtitle: 'App que conecta a quien recicla con quien reutiliza',
    description:
      'Muchos quieren reciclar, pocos saben cómo ni con quién. Una app que une a vecinos con emprendedores y recicladores, de la investigación al prototipo en alta fidelidad.',
    rol: 'Pruebas de usabilidad y rediseño del prototipo',
    image: `${C}/revo/cubierta.webp`,
    visual: { tipo: 'moviles', marco: false, fondo: 'linear-gradient(140deg, #0E8A63 0%, #0B6B50 55%, #08493A 100%)', pantallas: [`${C}/revo/proceso-4.webp`, `${C}/revo/proceso-1.webp`, `${C}/revo/agenda-3.webp`] },
    tags: ['APP MÓVIL', 'DESIGN THINKING', 'PROTOTIPO'],
  },
];
