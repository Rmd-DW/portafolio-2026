import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import Rasty from '@/components/ui/Rasty';

export const metadata = {
  title: 'Rasty • Copiloto de Roberto Munizaga',
  description: 'Conoce a Rasty, el lobo gris con chaqueta de piloto.',
};

export default function RastyPage() {
  return (
    <main className="min-h-screen bg-[#101820] flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Back button */}
      <div className="absolute top-6 left-6 z-10">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-wider font-bold text-[#2EE6FF] hover:text-white transition-colors bg-[#0E1624]/80 border border-[#1F2A3D] px-4 py-2 rounded-xl backdrop-blur-md"
        >
          <ArrowLeft className="w-4 h-4" />
          Volver al Portafolio
        </Link>
      </div>

      {/* Ambient background glow */}
      <div className="absolute w-[450px] h-[450px] rounded-full bg-[#2EE6FF]/10 blur-[130px] pointer-events-none" />

      {/* Rasty inline view */}
      <div className="relative z-10 flex flex-col items-center text-center max-w-md">
        <img
          src="/rasty.gif"
          alt="Rasty, el lobo gris con chaqueta de piloto, saludando."
          width={420}
          height={700}
          className="w-[280px] max-w-full h-auto drop-shadow-[0_15px_35px_rgba(0,0,0,0.6)]"
        />

        <div className="mt-6">
          <span className="text-[11px] font-bold tracking-[0.25em] uppercase text-[#2EE6FF] bg-[#2EE6FF]/10 border border-[#2EE6FF]/30 px-3.5 py-1 rounded-full">
            Copiloto Oficial
          </span>
          <h1 className="text-2xl font-black text-white mt-3 tracking-tight">
            Rasty
          </h1>
          <p className="text-sm text-[#94A3B8] mt-2 leading-relaxed">
            El lobo gris con chaqueta de piloto, siempre listo para el despegue y las nuevas aventuras de diseño &amp; código.
          </p>
        </div>
      </div>
    </main>
  );
}
