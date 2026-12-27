import { Palette, Code2, Fingerprint, Workflow, Layers, Linkedin, Github, Instagram, GraduationCap } from 'lucide-react';

/* ============================================================
   DATOS
   ============================================================ */

export const EASE = [0.16, 1, 0.3, 1];

export const NAV = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'proyectos', label: 'Proyectos' },
  { id: 'acerca', label: 'Sobre mí' },
  { id: 'servicios', label: 'Servicios' },
];

export const ROTA = ['apps móviles', 'sitios web', 'plataformas de datos', 'identidades visuales'];

export const CIFRAS = [
  { n: 5, pre: '', suf: '', label: 'productos digitales entregados entre 2025 y 2026' },
  { n: 4, pre: '+', suf: ' años', label: 'formando diseñadores UX/UI' },
  { n: 3, pre: '', suf: '', label: 'secciones a cargo en INACAP, en dos carreras' },
];

export const SKILLS_DATA = [
  {
    category: 'Diseño',
    icon: Palette,
    items: ['Figma', 'Maze', 'Illustrator', 'Photoshop', 'After Effects', 'Procreate', 'Excalidraw'],
  },
  {
    category: 'Desarrollo',
    icon: Code2,
    items: ['HTML', 'CSS', 'JavaScript', 'React', 'React Native', 'Tailwind CSS', 'Bootstrap'],
  },
  {
    category: 'Metodologías',
    icon: Layers,
    items: ['Design Thinking', 'Lean UX', 'Design Sprint', 'Scrum'],
  },
];

export const EXPERIENCIA = [
  { lugar: 'INACAP', rol: 'Docente de Diseño Digital (UX/UI)', periodo: '2026 – hoy' },
  { lugar: 'Talento Digital para Chile', rol: 'Facilitador de Diseño UX/UI', periodo: '2025 – 2026' },
  { lugar: 'Universidad del Desarrollo', rol: 'Coach instructor, Bootcamp UX/UI', periodo: '2022 – 2025' },
  { lugar: 'MindHub LA', rol: 'Tutor ayudante y Product Owner', periodo: '2025' },
  { lugar: 'Adalid Formación y Empleo', rol: 'Facilitador y coach instruccional', periodo: '2022 – 2023' },
];

export const SERVICES_DATA = [
  {
    id: 'ux-ui',
    title: 'Diseño UX/UI',
    icon: Palette,
    description: 'Investigación, arquitectura, prototipos y pruebas con usuarios.',
    features: ['Investigación de usuarios', 'Prototipos interactivos', 'Sistemas de diseño'],
  },
  {
    id: 'frontend',
    title: 'Desarrollo front-end',
    icon: Code2,
    description: 'Interfaces web y móviles responsivas, accesibles y bien construidas.',
    features: ['React y React Native', 'Responsive y mobile-first', 'Accesibilidad WCAG'],
  },
  {
    id: 'branding',
    title: 'Branding digital',
    icon: Fingerprint,
    description: 'Identidades visuales coherentes, listas para pantallas.',
    features: ['Logos e identidad', 'Guías de estilo', 'Aplicaciones digitales'],
  },
  {
    id: 'automatizacion',
    title: 'Automatización e IA',
    icon: Workflow,
    description: 'Procesos automatizados e IA integrada a tu trabajo diario.',
    features: ['Automatización de procesos', 'Integración de IA', 'Conexión entre herramientas'],
  },
  {
    id: 'consultoria',
    title: 'Mentoría y clases',
    icon: GraduationCap,
    description: 'Formación en diseño UX/UI para personas y equipos.',
    features: ['Asesoría UX/UI', 'Revisión de portafolios', 'Clases personalizadas'],
  },
];

export const TELEFONO = { texto: '+56 9 3966 2430', href: 'tel:+56939662430' };
export const EMAIL = 'r.munizaga.d@gmail.com';

export const SOCIAL_LINKS = [
  { name: 'LinkedIn', icon: Linkedin, url: 'https://www.linkedin.com/in/roberto-munizaga/' },
  { name: 'GitHub', icon: Github, url: 'https://github.com/Rmd-DW' },
  { name: 'Instagram', icon: Instagram, url: 'https://www.instagram.com/rob_uxd/' },
];
