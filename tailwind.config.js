/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx,ts,tsx}',
    './components/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-montserrat)', 'var(--font-inter)', 'sans-serif'],
        caso: ['var(--font-unbounded)', 'var(--font-montserrat)', 'sans-serif'],
        mono: ['var(--font-plex-mono)', 'ui-monospace', 'monospace'],
      },
      /* Escala tipográfica fluida (móvil → escritorio). */
      fontSize: {
        'd-hero': ['clamp(2.5rem, 1.4rem + 4.6vw, 5.25rem)', { lineHeight: '1.02', letterSpacing: '-0.03em' }],
        'd-h2': ['clamp(2rem, 1.35rem + 2.6vw, 3.5rem)', { lineHeight: '1.08', letterSpacing: '-0.025em' }],
        'd-h3': ['clamp(1.5rem, 1.2rem + 1vw, 2rem)', { lineHeight: '1.15', letterSpacing: '-0.02em' }],
        'b-lg': ['clamp(1.0625rem, 1rem + 0.3vw, 1.25rem)', { lineHeight: '1.6' }],
      },
      colors: {
        /* Superficies */
        fondo: '#080B11',
        surface: '#101620',
        raised: '#171E2B',
        /* Texto */
        t1: '#F5F7FA',
        t2: '#A6B1C2',
        t3: '#8A97AB',
        /* Marca: el cian marca acción y estado, no decora. */
        accent: '#32DDF5',
        'accent-hover': '#7FEBFA',
        violeta: '#897AFF',
        /* Dimensiones del sistema orbital */
        diseno: '#32DDF5',
        tecnologia: '#897AFF',
        educacion: '#FFB65C',
        /* Bordes */
        line: '#253040',
        'line-strong': '#3A4658',
        /* Estados */
        ok: '#3EE0A0',
        error: '#FF8A8A',
      },
      maxWidth: { contenido: '1280px' },
      transitionTimingFunction: {
        'out-expo': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      transitionDuration: { 200: '200ms', 350: '350ms' },
    },
  },
  plugins: [],
};
