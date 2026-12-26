import './globals.css';
import { Montserrat, Unbounded } from 'next/font/google';

const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-montserrat',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700', '800'],
});

const unbounded = Unbounded({
  subsets: ['latin'],
  variable: '--font-unbounded',
  display: 'swap',
  weight: ['400', '500', '600', '700', '800', '900'],
});

export const metadata = {
  title: 'Roberto Munizaga — Diseñador UX/UI & Desarrollador Front-end',
  description:
    'Diseñador integral especializado en UX/UI y desarrollo de productos digitales accesibles, intuitivos y de alto impacto.',
  openGraph: {
    title: 'Roberto Munizaga — Diseñador UX/UI & Desarrollador Front-end',
    description:
      'Diseñador integral especializado en UX/UI y desarrollo de productos digitales accesibles, intuitivos y de alto impacto.',
    url: 'https://robertomunizaga.dev',
    siteName: 'Roberto Munizaga Portafolio',
    locale: 'es_CL',
    type: 'website',
    images: [
      {
        url: '/images/bg-img.jpg',
        width: 1200,
        height: 630,
        alt: 'Roberto Munizaga — Portafolio Profesional',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Roberto Munizaga — Diseñador UX/UI & Desarrollador Front-end',
    description:
      'Diseñador integral especializado en UX/UI y desarrollo de productos digitales accesibles, intuitivos y de alto impacto.',
    images: ['/images/bg-img.jpg'],
  },
};

export const viewport = {
  themeColor: '#0A0D12',
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" className="scroll-smooth">
      <body
        className={`${montserrat.variable} ${unbounded.variable} font-sans bg-[#0A0D12] text-[#94A3B8] antialiased selection:bg-[#06b6d4] selection:text-[#06080C]`}
      >
        {children}
      </body>
    </html>
  );
}
