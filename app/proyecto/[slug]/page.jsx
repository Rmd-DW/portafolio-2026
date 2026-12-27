import { notFound } from 'next/navigation';
import { PROJECTS_DATA } from '../data';
import { Barra, Siguiente } from '@/components/casos/Marco';
import IonChile from '@/components/casos/IonChile';
import Plansat from '@/components/casos/Plansat';
import Revo from '@/components/casos/Revo';
import Cedres from '@/components/casos/Cedres';
import Appano from '@/components/casos/Appano';
import Anato from '@/components/casos/Anato';
import Fave from '@/components/casos/Fave';

const CASOS = {
  'ion-chile': { Caso: IonChile, sitio: 'https://www.ionchile.cl/' },
  plansat: { Caso: Plansat },
  fave: { Caso: Fave, sitio: 'https://fave-chile.cl/', textoSitio: 'Ver avance en línea' },
  revo: { Caso: Revo, prototipo: 'https://www.figma.com/proto/w8PfseLySXzT4QqEdZbK5M/REVO?node-id=565-6703&starting-point-node-id=565%3A6703&scaling=scale-down' },
  cedres: { Caso: Cedres, sitio: 'https://cedres.uv.cl/es/' },
  appano: { Caso: Appano },
  anato: { Caso: Anato, prototipo: 'https://www.figma.com/proto/ldkOLhGrmHbFMYc55Qhvo8/ANATO?node-id=300-5228&starting-point-node-id=300%3A5228' },
};

export const dynamicParams = false;
export const generateStaticParams = () => PROJECTS_DATA.map(({ slug }) => ({ slug }));

export function generateMetadata({ params }) {
  const p = PROJECTS_DATA.find((x) => x.slug === params.slug);
  return p ? { title: `${p.title}: ${p.subtitle} | Roberto Munizaga`, description: p.description } : {};
}

export default function ProjectPage({ params }) {
  const caso = CASOS[params.slug];
  if (!caso) return notFound();
  const i = PROJECTS_DATA.findIndex((p) => p.slug === params.slug);
  const { Caso, sitio, textoSitio, prototipo } = caso;
  return (
    <>
      <Barra sitio={sitio} textoSitio={textoSitio} prototipo={prototipo} />
      <Caso />
      <Siguiente next={PROJECTS_DATA[(i + 1) % PROJECTS_DATA.length]} />
    </>
  );
}
