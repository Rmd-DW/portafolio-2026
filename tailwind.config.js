/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx,ts,tsx}',
    './components/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-montserrat)', 'system-ui', 'sans-serif'],
        display: ['var(--font-unbounded)', 'sans-serif'],
        mono: ['JetBrains Mono', 'IBM Plex Mono', 'monospace'],
      },
      colors: {
        void: '#06080C',
        base: '#0A0D12',
        surface: '#0E131C',
        card: '#121824',
        'card-hover': '#162030',
        raised: '#161B23',
        overlay: '#232932',
        // Texto
        t1: '#F2F4F7',
        t2: '#B4BCC8',
        t3: '#AEB7C4',
        // Acento Cyan y branding
        accent: '#2EE6FF',
        cyan: {
          400: '#22d3ee',
          500: '#06b6d4',
          600: '#0891b2',
        },
        alu: '#D6DAE0',
        // Bordes
        'bd-sub': '#2E3540',
        'bd-str': '#474F5C',
        'bd-int': '#7B8492',
        // Señales de proyecto
        ion: '#FF9BA3',
        plansat: '#C3B2FF',
        revo: '#3EE0A0',
      },
      transitionTimingFunction: {
        'out-expo': 'cubic-bezier(0.22, 1, 0.36, 1)',
        'signal': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
};
