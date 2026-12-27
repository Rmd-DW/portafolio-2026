import { Linkedin, Github, Instagram } from 'lucide-react';

/* Datos y textos de la landing. Solo información verificable: nada de clientes,
   cifras o logros que no estén respaldados por el CV o los casos. */

export const EASE = [0.16, 1, 0.3, 1];

/* Duraciones del sistema de movimiento (segundos). */
export const DUR = { micro: 0.2, transicion: 0.35, revelar: 0.55 };

export const NAV = [
  { id: 'proyectos', label: 'Proyectos' },
  { id: 'acerca', label: 'Sobre mí' },
  { id: 'docencia', label: 'Docencia' },
  { id: 'servicios', label: 'Servicios' },
];

export const CV = '/CV_Roberto_Munizaga.pdf';

export const CIFRAS = [
  { n: 5, pre: '', suf: '', label: 'productos digitales entregados entre 2025 y 2026' },
  { n: 4, pre: '+', suf: ' años', label: 'formando diseñadores UX/UI' },
  { n: 3, pre: '', suf: '', label: 'secciones a cargo en INACAP, en dos carreras' },
];

/* Las tres dimensiones del sistema orbital. Cada afirmación se puede comprobar en los casos o el CV. */
export const DIMENSIONES_TEXTO = {
  diseno: { titulo: 'Investigo, diseño y pruebo', d: 'Entrevistas, encuestas y benchmark antes de dibujar. Pruebas moderadas y no moderadas en Maze antes de programar.' },
  tecnologia: { titulo: 'Construyo lo que diseño', d: 'Llevo el diseño a React, React Native o el CMS del proyecto, cuidando que Figma y el código digan lo mismo.' },
  educacion: { titulo: 'Enseño lo que hago', d: 'Formo diseñadores UX/UI desde 2022, hoy en INACAP. Explicar una decisión me obliga a tenerla clara.' },
};

export const HERRAMIENTAS = [
  { grupo: 'Diseño', items: 'Figma, Maze, Illustrator, Photoshop, After Effects, Procreate, Excalidraw' },
  { grupo: 'Desarrollo', items: 'HTML, CSS, JavaScript, React, React Native, Tailwind CSS, Bootstrap' },
  { grupo: 'Métodos', items: 'Design Thinking, Lean UX, Design Sprint, Scrum' },
];

export const EXPERIENCIA = [
  { lugar: 'INACAP', rol: 'Docente de Diseño Digital (UX/UI)', periodo: '2026 – hoy' },
  { lugar: 'Talento Digital para Chile', rol: 'Facilitador de Diseño UX/UI', periodo: '2025 – 2026' },
  { lugar: 'Universidad del Desarrollo', rol: 'Coach instructor, Bootcamp UX/UI', periodo: '2022 – 2025' },
  { lugar: 'MindHub LA', rol: 'Tutor ayudante y Product Owner', periodo: '2025' },
  { lugar: 'Adalid Formación y Empleo', rol: 'Facilitador y coach instruccional', periodo: '2022 – 2023' },
];

export const FOTOS_CLASES = [
  { src: '/images/clase-online-1.webp', alt: 'Clase online por videollamada con estudiantes de diseño UX/UI' },
  { src: '/images/clase-online-3.webp', alt: 'Presentación en clase del prototipo móvil Mamatch en Figma' },
  { src: '/images/clase-online-4.webp', alt: 'Presentación en clase del contexto y la problemática de un proyecto UX/UI' },
  { src: '/images/clase-online-2.webp', alt: 'Clase online por videollamada con otro grupo de diseño UX/UI' },
];

/* Servicios: dos principales y tres complementarios. */
export const SERVICIOS_PRINCIPALES = [
  {
    id: 'ux-ui',
    dimension: 'diseno',
    title: 'Diseño UX/UI',
    description: 'Investigo, ordeno y pruebo antes de que algo se programe, para que tu producto se entienda desde el primer uso.',
    features: ['Investigación de usuarios', 'Arquitectura de información', 'Prototipos interactivos', 'Pruebas de usabilidad', 'Sistemas de diseño'],
  },
  {
    id: 'frontend',
    dimension: 'tecnologia',
    title: 'Desarrollo front-end',
    description: 'Convierto el diseño en interfaces web y móviles responsivas y accesibles, listas para crecer sin desordenarse.',
    features: ['React y React Native', 'Responsive y mobile-first', 'Accesibilidad WCAG', 'Componentes reutilizables'],
  },
];

export const SERVICIOS_COMPLEMENTARIOS = [
  { id: 'branding', dimension: 'diseno', title: 'Branding digital', description: 'Una identidad coherente que funcione en pantallas: logo, guía de estilo y aplicaciones digitales.' },
  { id: 'automatizacion', dimension: 'tecnologia', title: 'Automatización e IA', description: 'Automatizo tareas repetitivas e integro IA en las herramientas que ya usas.' },
  { id: 'mentoria', dimension: 'educacion', title: 'Mentoría y clases', description: 'Asesoría UX/UI, revisión de portafolios y clases para personas y equipos.' },
];

export const TELEFONO = { texto: '+56 9 3966 2430', href: 'tel:+56939662430' };
export const EMAIL = 'r.munizaga.d@gmail.com';

export const SOCIAL_LINKS = [
  { name: 'LinkedIn', icon: Linkedin, url: 'https://www.linkedin.com/in/roberto-munizaga/', usuario: 'roberto-munizaga' },
  { name: 'GitHub', icon: Github, url: 'https://github.com/Rmd-DW', usuario: 'Rmd-DW' },
  { name: 'Instagram', icon: Instagram, url: 'https://www.instagram.com/rob_uxd/', usuario: '@rob_uxd' },
];
