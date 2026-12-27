import Zoom from './Zoom';

const D = '/casos/fave';
const SITIO = 'https://fave-chile.cl/';

/* Índice de decisiones: cada grupo enlaza a su sección. */
const INDICE = [
  ['marca', 'Marca', 'Un cactus que también es territorio'],
  ['color', 'Color y tipografía', 'Verde para actuar, grises para leer'],
  ['navegacion', 'Navegación', 'Cuatro secciones y nada más'],
  ['inicio', 'Inicio', 'El paisaje primero, el mapa a un clic'],
  ['mapa', 'Mapa', 'Filtrar, elegir un hexágono, leer su ficha'],
  ['documentos', 'Documentos', 'Ver antes de descargar'],
  ['acerca', 'Acerca de', 'Explicar cómo se lee la prioridad'],
  ['movil', 'Móvil', 'La misma información en una columna'],
];

const PALETA = [
  ['#5C723B', 'Verde FAVE', 'Marca, botones y sección activa', true],
  ['#4A5C2F', 'Verde oscuro', 'Bordes y estado hover', true],
  ['#7C8372', 'Gris verdoso', 'Títulos y paneles de ayuda', true],
  ['#C9CEC1', 'Verde claro', 'Apoyo'],
  ['#E7E8E6', 'Gris panel', 'Fondo de contenidos'],
  ['#F3EFE7', 'Arena clara', 'Hover del botón secundario'],
];

const FOTOS = [
  ['casablanca', 'Casablanca'],
  ['pampa-pumo', 'Pampa del Pumo'],
  ['salar-ascotan', 'Salar Ascotán'],
  ['potrerillos', 'Potrerillos'],
];

const SIGUE = [
  ['Panel analítico', 'Ventana para elegir capas y cambiar el peso de cada variable.'],
  ['Ficha de reporte', 'Diseño del documento que se exporta desde cada hexágono.'],
  ['Mapa en celular', 'Ajuste de filtros, mapa y ficha a pantallas pequeñas.'],
];

const H2 = ({ children }) => (
  <h2 className="max-w-2xl text-3xl font-bold leading-tight text-[#3C4B26] md:text-4xl">{children}</h2>
);

/* Lista de decisiones: qué se decidió y para qué. */
const Decisiones = ({ items, className = '' }) => (
  <dl className={`divide-y divide-[#D5D8CD] border-y border-[#D5D8CD] ${className}`}>
    {items.map(([que, para]) => (
      <div key={que} className="py-5">
        <dt className="text-lg font-semibold leading-snug text-[#3C4B26]">{que}</dt>
        <dd className="mt-1.5 text-[16px] leading-relaxed text-[#50574A]">{para}</dd>
      </div>
    ))}
  </dl>
);

const Pantalla = ({ src, alt, pie, className = '' }) => (
  <figure className={className}>
    <Zoom src={`${D}/${src}.webp`} alt={alt} className="rounded-lg border border-[#D5D8CD] bg-white" />
    {pie && <figcaption className="mt-3 text-sm text-[#50574A]">{pie}</figcaption>}
  </figure>
);

/* FAVE Chile: el caso se organiza por decisiones de diseño, con un índice que lleva a cada una. */
export default function Fave() {
  const seccion = 'mx-auto max-w-6xl scroll-mt-24 px-6 py-16 md:py-24';
  return (
    <main className="caso bg-[#FAF9F5] font-sans text-[#2F3429]">
      {/* Hero */}
      <section className="bg-[#5C723B] text-white">
        <div className="mx-auto max-w-6xl px-6 pt-14 md:pt-20">
          <p className="inline-flex items-center gap-2.5 rounded-full bg-white px-4 py-1.5 text-sm font-bold text-[#3C4B26]">
            <span className="h-2 w-2 rounded-full bg-[#C77700]" aria-hidden="true" /> En proceso
          </p>
          <div className="mt-7 grid gap-10 md:grid-cols-[1.25fr_1fr] md:gap-16">
            <div>
              <h1 className="text-5xl font-bold tracking-tight md:text-7xl">FAVE Chile</h1>
              <p className="mt-6 max-w-xl text-xl leading-relaxed">
                Plataforma web para identificar qué zonas de formaciones xerofíticas, la vegetación de los ambientes secos de Chile, conviene proteger primero.
              </p>
              <a href={SITIO} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-white px-6 py-3 font-semibold text-[#3C4B26] transition hover:bg-[#F3EFE7]">
                Ver avance en fave-chile.cl <span aria-hidden="true">↗</span>
              </a>
            </div>
            <dl className="space-y-4 text-[15px]">
              {[
                ['Mi rol', 'Diseño de producto, marca y front-end'],
                ['Para', 'Instituto de Ecología y Biodiversidad (IEB)'],
                ['Front-end', 'Bootstrap, HTML, CSS y JavaScript'],
                ['Backend', 'Python, fuera de mi rol'],
                ['Año', '2026'],
              ].map(([k, v]) => (
                <div key={k} className="grid grid-cols-[92px_1fr] gap-4 border-t border-white/30 pt-4"><dt>{k}</dt><dd className="font-semibold">{v}</dd></div>
              ))}
            </dl>
          </div>
          <div className="mt-14 overflow-hidden rounded-t-xl md:mt-20">
            <img src={`${D}/inicio.webp`} alt="Inicio de FAVE Chile: foto de una quebrada altiplánica con el título de la plataforma y los botones Ir al mapa y Documentos técnicos" className="w-full" />
          </div>
        </div>
      </section>

      {/* Problema e índice */}
      <section className={seccion}>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-20">
          <div>
            <H2>Datos científicos que sirvan para planificar</H2>
            <p className="mt-5 text-lg leading-relaxed">
              FAVE cruza valor ecológico, amenazas y nivel de protección sobre una malla de hexágonos. El desafío fue que esa información se pudiera leer y usar en planificación y gestión pública.
            </p>
          </div>
          <nav aria-label="Decisiones de diseño">
            <p className="text-lg font-bold text-[#3C4B26]">Decisiones de diseño</p>
            <ul className="mt-4 border-t border-[#D5D8CD]">
              {INDICE.map(([id, nombre, idea]) => (
                <li key={id} className="border-b border-[#D5D8CD]">
                  <a href={`#${id}`} className="group grid min-h-[52px] items-center gap-x-6 py-3 transition-colors hover:bg-[#EEF0E7] sm:grid-cols-[180px_1fr] sm:px-3">
                    <span className="font-semibold text-[#4A5C2F] group-hover:underline">{nombre}</span>
                    <span className="text-[15px] text-[#50574A]">{idea}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      {/* Marca */}
      <section id="marca" className="scroll-mt-16 bg-white">
        <div className={seccion}>
          <H2>Marca: un cactus que también es territorio</H2>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <img src={`${D}/logo-fondo-verde.webp`} alt="Logo FAVE Chile en blanco sobre verde" loading="lazy" className="w-full rounded-lg" />
            <img src={`${D}/logo-verde.webp`} alt="Logo FAVE Chile en verde sobre blanco" loading="lazy" className="w-full rounded-lg border border-[#D5D8CD]" />
            <img src={`${D}/isologo.webp`} alt="Isologo circular con el cactus" loading="lazy" className="w-full rounded-lg border border-[#D5D8CD]" />
            <figure>
              <img src={`${D}/exploracion-hexagono.webp`} alt="Exploración de logo con el cactus dentro de un hexágono" loading="lazy" className="w-full rounded-lg border border-[#D5D8CD]" />
              <figcaption className="mt-3 text-sm text-[#50574A]">Exploración con hexágono, la forma de la malla del mapa</figcaption>
            </figure>
          </div>
          <Decisiones className="mt-12" items={[
            ['Cactus de líneas paralelas', 'Identifica de inmediato la vegetación que estudia el proyecto, y sus trazos recuerdan las curvas de nivel de un mapa.'],
            ['El tallo se vuelve suelo', 'La línea dobla y sostiene la palabra «Chile»: une planta, territorio y nombre en una sola forma.'],
            ['Logo completo e isologo circular', 'El completo va en la cabecera y el pie; el circular resuelve los espacios chicos.'],
          ]} />
        </div>
      </section>

      {/* Color y tipografía */}
      <section id="color" className={seccion}>
        <H2>Color y tipografía: verde para actuar, grises para leer</H2>
        <ul className="mt-10 grid grid-cols-2 overflow-hidden rounded-lg border border-[#D5D8CD] md:grid-cols-3 lg:grid-cols-6">
          {PALETA.map(([hex, nombre, uso, oscuro]) => (
            <li key={hex} className={`flex min-h-[190px] flex-col justify-end p-4 ${oscuro ? 'text-white' : 'text-[#2F3429]'}`} style={{ backgroundColor: hex }}>
              <b className="font-bold">{nombre}</b>
              <span className="text-sm font-semibold">{hex}</span>
              <span className="mt-1 text-sm font-medium leading-snug">{uso}</span>
            </li>
          ))}
        </ul>
        <Decisiones className="mt-12" items={[
          ['Un solo verde para la acción', 'Botones principales y sección activa comparten color, así se reconoce dónde estás y qué puedes hacer.'],
          ['Neutros con base verde', 'Los paneles acompañan sin competir con los colores del mapa.'],
          ['Montserrat en toda la interfaz', 'Una familia con varios pesos basta para separar títulos, etiquetas y lectura.'],
        ]} />
      </section>

      {/* Navegación + Inicio */}
      <section className="bg-[#EEF0E7]">
        <div className="mx-auto grid max-w-6xl gap-16 px-6 py-16 md:grid-cols-2 md:py-24">
          <div id="navegacion" className="scroll-mt-24">
            <H2>Navegación: cuatro secciones y nada más</H2>
            <Decisiones className="mt-8" items={[
              ['Inicio, Mapa, Documentos y Acerca de', 'Una arquitectura plana: todo queda a un clic desde cualquier página.'],
              ['Píldoras con icono y texto', 'El icono ayuda a reconocer y el texto evita dudas.'],
              ['Sección activa en verde sólido', 'La ubicación se entiende sin leer la dirección ni el título.'],
            ]} />
          </div>
          <div id="inicio" className="scroll-mt-24">
            <H2>Inicio: el paisaje primero, el mapa a un clic</H2>
            <Decisiones className="mt-8" items={[
              ['Fotos del territorio a pantalla completa', 'Muestran de qué ecosistemas se habla antes de entrar a los datos.'],
              ['Tarjeta translúcida con desenfoque', 'Mantiene legible el texto sobre cualquier foto del carrusel.'],
              ['Dos botones con distinto peso', '«Ir al mapa» es la tarea principal; «Documentos técnicos» queda como segunda opción.'],
            ]} />
          </div>
        </div>
      </section>

      {/* Mapa */}
      <section id="mapa" className={seccion}>
        <H2>Mapa: filtrar, elegir un hexágono, leer su ficha</H2>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed">Es el centro de la plataforma. La pantalla sigue el orden de la tarea, de izquierda a derecha.</p>
        <Pantalla className="mt-10" src="mapa" alt="Mapa de FAVE con filtros a la izquierda, malla de hexágonos al centro y la ficha del hexágono 19622 a la derecha" pie="Ficha de un hexágono con su índice y sus formaciones vegetacionales" />
        <div className="mt-12 grid items-start gap-x-14 md:grid-cols-2">
          <Decisiones items={[
            ['Malla de hexágonos', 'Divide el territorio en unidades iguales, que se pueden comparar entre sí.'],
            ['Filtros en cascada', 'Región habilita provincia y provincia habilita comuna, para no ofrecer combinaciones imposibles.'],
            ['Una capa a la vez', 'Activar una capa apaga la otra y evita superponer colores que se confunden.'],
          ]} />
          <Decisiones className="max-md:border-t-0" items={[
            ['Ficha junto al mapa', 'Los valores aparecen al lado, sin perder de vista el lugar elegido.'],
            ['Botón «Limpiar»', 'Vuelve al estado inicial en un paso.'],
            ['Exportar a PDF', 'La ficha sale de la plataforma y puede adjuntarse a un informe.'],
          ]} />
        </div>
      </section>

      {/* Documentos + Acerca */}
      <section className="bg-white">
        <div id="documentos" className={seccion}>
          <div className="grid items-start gap-12 lg:grid-cols-[1.4fr_1fr]">
            <Pantalla src="documentos" alt="Documentación técnica: filtro a la izquierda y tres tarjetas de artículos con botón Previsualizar" />
            <div>
              <H2>Documentos: ver antes de descargar</H2>
              <Decisiones className="mt-8" items={[
                ['Un filtro por tipo', 'Artículos, estudios de impacto ambiental, informes y normativa en una sola lista.'],
                ['Vista previa en ventana', 'El PDF se abre sin salir de la página y se descarga solo si sirve.'],
                ['Tarjetas iguales', 'Título, descripción y botón siempre en el mismo lugar.'],
              ]} />
            </div>
          </div>
        </div>
        <div id="acerca" className={`${seccion} !pt-0`}>
          <div className="grid items-start gap-12 lg:grid-cols-[1fr_1.4fr]">
            <div>
              <H2>Acerca de: explicar cómo se lee la prioridad</H2>
              <Decisiones className="mt-8" items={[
                ['La regla, en una frase', 'La prioridad sube cuando el valor ecológico es alto y la protección es baja.'],
                ['Pilares en cuatro tarjetas', 'Icono, título y una frase para resumir los objetivos del proyecto.'],
                ['Aviso de alcance en el pie', 'Recuerda que la plataforma es un apoyo técnico y no reemplaza decisiones administrativas.'],
              ]} />
            </div>
            <Pantalla src="acerca" alt="Página Acerca del proyecto completa: propósito, pilares de acción, interpretación de la prioridad, marco legal y galería del territorio" />
          </div>
          <ul className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {FOTOS.map(([f, nombre]) => (
              <li key={f}>
                <img src={`${D}/${f}.webp`} alt={`Vegetación y paisaje de ${nombre}`} loading="lazy" className="aspect-square w-full rounded-lg object-cover" />
                <p className="mt-2 text-sm text-[#50574A]">{nombre}</p>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-[#50574A]">Fotos de la galería del territorio de la plataforma</p>
        </div>
      </section>

      {/* Móvil */}
      <section id="movil" className={seccion}>
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <H2>Móvil: la misma información en una columna</H2>
            <Decisiones className="mt-8" items={[
              ['Menú desplegable con botones anchos', 'Las cuatro secciones ocupan todo el ancho y son fáciles de tocar.'],
              ['Botones apilados', 'La acción principal se mantiene arriba.'],
              ['Filtro antes que resultados', 'En Documentos se elige el tipo y las tarjetas siguen debajo.'],
            ]} />
          </div>
          <div className="grid grid-cols-2 gap-4 sm:gap-6">
            <Pantalla src="movil-inicio" alt="Inicio de FAVE en pantalla angosta" pie="Inicio" />
            <Pantalla src="movil-documentos" alt="Documentos de FAVE en pantalla angosta" pie="Documentos" />
          </div>
        </div>
      </section>

      {/* Lo que sigue */}
      <section className="bg-[#3C4B26] text-white">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
          <h2 className="text-3xl font-bold leading-tight md:text-4xl">El proyecto sigue en proceso</h2>
          <ul className="mt-10 grid gap-8 md:grid-cols-3">
            {SIGUE.map(([t, d]) => (
              <li key={t} className="border-t border-white/40 pt-5">
                <h3 className="text-lg font-semibold">{t}</h3>
                <p className="mt-2 leading-relaxed text-[#E7EBDD]">{d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
