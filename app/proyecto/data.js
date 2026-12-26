import { ArrowUpRight } from 'lucide-react';

/* Filtros de la sección Proyectos. Cada proyecto indica los suyos en `tipos`. */
export const FILTROS = [
  ['todos', 'Todos'],
  ['web', 'Web'],
  ['app', 'App'],
  ['academico', 'Proyecto académico'],
];

export const PROJECTS_DATA = [
  {
    id: 'project-6',
    slug: 'anato',
    tipos: ['app', 'academico'],
    title: 'ANATO',
    subtitle: 'App gamificada para aprender anatomía',
    description:
      'Mi proyecto de título: de la investigación con estudiantes y docentes a un prototipo con lecciones, atlas interactivo y desafíos, probado con 24 personas.',
    image: '/casos/anato/cubierta.webp',
    tags: ['UX RESEARCH', 'APP MÓVIL', 'GAMIFICACIÓN'],
    ctaText: 'Ver caso de estudio',
    ctaIcon: ArrowUpRight,
  },
  {
    id: 'project-5',
    slug: 'appano',
    tipos: ['app'],
    title: 'APPAÑO',
    subtitle: 'App para reportar violencia de género',
    description:
      'Diseño UX/UI y front-end en React Native de una app para reportar, informarse y encontrar ayuda, con la seguridad de la usuaria primero.',
    image: '/casos/appano/cubierta.webp',
    tags: ['APP MÓVIL', 'UX/UI', 'REACT NATIVE'],
    ctaText: 'Ver caso de estudio',
    ctaIcon: ArrowUpRight,
  },
  {
    id: 'project-4',
    slug: 'cedres',
    tipos: ['web'],
    title: 'CEDRES UV',
    subtitle: 'Identidad y sitio web institucional',
    description:
      'Nueva marca, lineamientos y sitio bilingüe en Joomla para el Centro de Derecho, Regulación y Economía Sustentable de la U. de Valparaíso.',
    image: '/casos/cedres/cubierta.webp',
    tags: ['BRANDING', 'UI', 'JOOMLA'],
    ctaText: 'Ver caso de estudio',
    ctaIcon: ArrowUpRight,
  },
  {
    id: 'project-2',
    slug: 'plansat',
    tipos: ['web'],
    title: 'PLANSAT',
    subtitle: 'Datos de incendios forestales en Ñuble',
    description:
      'Plataforma abierta para explorar datos históricos de incendios, desarrollada para la Facultad de Ciencias de la U. de Valparaíso.',
    image: '/casos/plansat/cubierta.webp',
    tags: ['UX RESEARCH', 'DASHBOARD', 'MAZE'],
    ctaText: 'Ver caso de estudio',
    ctaIcon: ArrowUpRight,
  },
  {
    id: 'project-1',
    slug: 'ion-chile',
    tipos: ['web'],
    title: 'ION CHILE',
    subtitle: 'Marca y landing page corporativa',
    description:
      'Identidad visual, diseño y desarrollo front-end de la landing de una empresa de equipamiento de defensa.',
    image: '/casos/ion-chile/cubierta.webp',
    tags: ['BRANDING', 'UI', 'FRONT-END'],
    ctaText: 'Ver caso de estudio',
    ctaIcon: ArrowUpRight,
  },
  {
    id: 'project-3',
    slug: 'revo',
    tipos: ['app', 'academico'],
    title: 'REVO APP',
    subtitle: 'App que conecta a quien recicla con quien reutiliza',
    description:
      'De la investigación al prototipo en alta fidelidad de una app que une a vecinos con emprendedores y recicladores.',
    image: '/casos/revo/cubierta.webp',
    tags: ['APP MÓVIL', 'DESIGN THINKING', 'PROTOTIPO'],
    ctaText: 'Ver caso de estudio',
    ctaIcon: ArrowUpRight,
  },
];
