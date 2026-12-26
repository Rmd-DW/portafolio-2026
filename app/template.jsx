'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { registrar } from '@/components/casos/historial';

/* Transición suave al cambiar de página (landing ↔ casos).
   Solo opacidad: un transform aquí rompería los elementos fixed (cabecera, menú, Rasty). */
export default function Template({ children }) {
  const ruta = usePathname();
  useEffect(() => registrar(ruta), [ruta]);
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}
