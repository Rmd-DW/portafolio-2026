'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { hayAnterior } from './historial';

/* Vuelve a la página anterior. Si se entró directo al caso, lleva a los proyectos. */
export default function Volver() {
  const router = useRouter();
  return (
    <Link
      href="/#proyectos"
      onClick={(e) => { if (hayAnterior() && !e.metaKey && !e.ctrlKey) { e.preventDefault(); router.back(); } }}
      className="group inline-flex min-h-[44px] items-center gap-2 hover:text-[#2EE6FF]"
    >
      <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" aria-hidden="true" /> Volver atrás
    </Link>
  );
}
