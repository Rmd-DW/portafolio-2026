import './globals.css';
import { Inter, Montserrat, Unbounded, IBM_Plex_Mono } from 'next/font/google';

/* Montserrat para titulares de la landing, Unbounded para los titulares de los casos,
   Inter para leer e IBM Plex Mono para datos y etiquetas. */
const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const montserrat = Montserrat({ subsets: ['latin'], variable: '--font-montserrat', display: 'swap', weight: ['500', '600', '700', '800'] });
const unbounded = Unbounded({ subsets: ['latin'], variable: '--font-unbounded', display: 'swap', weight: ['700', '800'] });
const plexMono = IBM_Plex_Mono({ subsets: ['latin'], variable: '--font-plex-mono', display: 'swap', weight: ['400', '500'] });

const TITULO = 'Roberto Munizaga · Product Designer, UX/UI y front-end';
const DESCRIPCION =
  'Diseño experiencias digitales que simplifican lo complejo. Product designer, desarrollador front-end y docente en Viña del Mar, Chile.';

export const metadata = {
  metadataBase: new URL('https://robertomunizaga.dev'),
  title: TITULO,
  description: DESCRIPCION,
  alternates: { canonical: '/' },
  openGraph: {
    title: TITULO,
    description: DESCRIPCION,
    url: 'https://robertomunizaga.dev',
    siteName: 'Roberto Munizaga',
    locale: 'es_CL',
    type: 'website',
    images: [{ url: '/images/bg-img.jpg', width: 1200, height: 630, alt: 'Roberto Munizaga, portafolio' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITULO,
    description: DESCRIPCION,
    images: ['/images/bg-img.jpg'],
  },
};

export const viewport = {
  themeColor: '#080B11',
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className={`${inter.variable} ${montserrat.variable} ${unbounded.variable} ${plexMono.variable} bg-fondo font-sans text-t1 antialiased`}>
        {children}
      </body>
    </html>
  );
}
