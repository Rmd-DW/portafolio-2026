import { ArrowDown, ArrowRight } from 'lucide-react';
import Zoom from './Zoom';
import Galeria from './Galeria';

const D = '/casos/anato';

/* Esquema de investigación: [método, con quién o dónde, qué entregó] */
const FRENTES = [
  { t: 'Investigación de usuario', d: 'Escuchar y observar', color: '#7352F6', metodos: [
    ['Encuesta en Google Forms', '31 estudiantes de carreras de la salud', 'Hábitos, dificultades e intención de uso'],
    ['Entrevistas', '3 docentes de anatomía, con una pauta de 5 ejes', 'Barreras y condiciones para usarla en clases'],
    ['Visitas a terreno', 'Laboratorios de la UV y la PUCV', 'Registro de cómo se enseña y con qué material'],
  ] },
  { t: 'Investigación de mercado', d: 'Revisar lo que ya existe', color: '#5034B8', metodos: [
    ['Medios de las universidades', 'Instagram y sitios web de UV, PUCV y UPLA', 'Mallas y forma de comunicar la asignatura'],
    ['Benchmark', '4 plataformas de anatomía y Duolingo', 'Vacíos y buenas prácticas'],
  ] },
];

/* Síntesis de las grabaciones, no citas textuales. Los docentes autorizaron su nombre y su foto. */
const DOCENTES = [
  { k: 'sandoval', n: 'Sergio Sandoval', u: 'Kinesiología, Universidad de Valparaíso',
    dificultad: 'La terminología básica, la posición anatómica y los planos. Son muchos contenidos y muy específicos.',
    pide: 'Explorar de forma lúdica los mismos contenidos de la bibliografía obligatoria.',
    decision: 'El primer módulo parte por las generalidades y se basa en el Latarjet.' },
  { k: 'vega', n: 'Gustavo Vega', u: 'Instituto de Biología, PUCV',
    dificultad: 'Pasar del dibujo plano al cuerpo en tres dimensiones. Además, se evita la lectura extensa.',
    pide: 'Entrenar la tridimensionalidad con algo rápido y gamificado, para el tiempo libre.',
    decision: 'Un atlas que se gira, retos breves y respuesta inmediata.' },
  { k: 'villarroel', n: 'Mauricio Villarroel', u: 'Anatomista, Universidad de Playa Ancha',
    dificultad: 'Asimilar entre 5.000 y 6.000 términos y no confundir izquierda y derecha al ver el cuerpo de frente.',
    pide: 'Terminología internacional, avance por niveles y revisión de especialistas.',
    decision: 'Nombres según la Terminología Anatómica. La revisión con especialistas es el paso que sigue.' },
];

const SECCIONES = [
  ['Módulos', ['Portada del módulo', 'Lectura', 'Podcast opcional', '10 retos', 'Resultado', 'Repaso de errores'], 'Medalla'],
  ['Desafío', ['Inicio de la Gincana', '10 preguntas', 'Respuesta inmediata', 'Final'], 'Copa'],
  ['Atlas', ['Introducción', 'Capas y giro', 'Explorar', 'Ponte a prueba'], 'Estrella'],
  ['Perfil', ['Mis datos', 'Progreso', 'Mis logros', 'Ajustes'], null],
];

/* Encuesta «Hábitos de Estudio en Anatomía Humana», Google Forms, abril de 2026, 31 respuestas. */
const GRAFICOS = [
  ['¿Cuál es tu mayor obstáculo?', [['Memorizar tantos términos', 48.4], ['Falta de tiempo para repasar', 25.8], ['Aburrimiento o falta de concentración', 12.9], ['Visualizar en 3D', 9.7]]],
  ['¿Con qué estudias más seguido?', [['Apuntes y resúmenes', 80.6], ['Videos explicativos', 67.7], ['Apps de anatomía 3D', 41.9], ['Atlas digitales', 25.8], ['Libros de texto físicos', 16.1]]],
];
const pct = (n) => `${String(n).replace('.', ',')} %`;

const foto = (k, r, alt, cap) => ({ src: `${D}/${k}.webp`, r, alt, cap });
const TERRENO = [
  foto('terreno-uv-1', 4 / 3, 'Estudiantes con delantal blanco estudian huesos en una mesa del laboratorio de la UV', 'Clase práctica, Kinesiología UV'),
  foto('terreno-uv-2', 4 / 3, 'Mesa con huesos ordenados y estudiantes en grupos en el laboratorio de la UV', 'Huesos para tomar y comparar, UV'),
  foto('terreno-pucv-1', 9 / 16, 'Modelos anatómicos de cuerpo completo: piel, esqueleto y músculos', 'Modelos por capas, PUCV'),
  foto('terreno-uv-3', 4 / 3, 'Estudiantes toman apuntes junto a los huesos en el laboratorio de la UV', 'Apuntes junto al material, UV'),
  foto('terreno-pucv-3', 9 / 16, 'Mesa con modelos de cerebro desarmables y coloreados por zonas', 'Modelos desarmables, PUCV'),
  foto('terreno-uv-4', 4 / 3, 'Vista general de una clase en el laboratorio de la UV, con un esqueleto a la derecha', 'Trabajo en grupos, UV'),
  foto('terreno-pucv-4', 16 / 9, 'Mesa larga con modelos anatómicos del cerebro y otros órganos', 'Mesa de trabajo, PUCV'),
  foto('terreno-pucv-2', 9 / 16, 'Vitrina con cráneos en el Instituto de Biología de la PUCV', 'Vitrina de cráneos, PUCV'),
  foto('terreno-pucv-5', 16 / 9, 'Laboratorio de la PUCV con vitrinas de material anatómico', 'Laboratorio, Instituto de Biología PUCV'),
];

const LAB = [
  ['Un estudiante observa el atlas de ANATO en el computador', 'Explorando el atlas'],
  ['Un estudiante mira el esqueleto del atlas con la mano en la boca', 'El atlas en la capa de huesos'],
  ['Una estudiante con audífonos responde una pregunta con una imagen anatómica', 'Una pregunta con imagen'],
  ['Un estudiante frente a una pantalla de ANATO en el computador', 'Un reto de la lección'],
  ['Un estudiante llega a la pantalla de un premio', 'Un premio desbloqueado'],
  ['Una participante usa el prototipo con el celular en la mano y otros participantes detrás', 'Participantes durante la sesión'],
];

const Ante = ({ children }) => <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[#5034B8]">{children}</p>;
const H2 = ({ children }) => (
  <h2 className="mt-2 max-w-3xl text-3xl font-bold leading-tight text-[#0B1C50] [text-wrap:balance] md:text-4xl">
    {children}
    <span className="mt-4 block h-1 w-14 rounded-full bg-[#08C8D6]" aria-hidden="true" />
  </h2>
);

export function Investigacion() {
  return (
    <section id="investigacion" className="border-y border-[#CFC8E8] bg-white">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <Ante>Investigación</Ante>
        <H2>Dos frentes para llegar a una misma oportunidad</H2>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#52607C]">
          Por un lado escuché a quienes aprenden y enseñan anatomía. Por otro, revisé cómo se resuelve hoy en universidades y plataformas.
        </p>

        {/* Esquema */}
        <div className="mt-12 space-y-6">
          {FRENTES.map((f) => (
            <div key={f.t} className="grid gap-4 lg:grid-cols-[210px_1fr]">
              <div className="flex flex-col justify-center rounded-[20px] p-6 text-white" style={{ backgroundColor: f.color }}>
                <h3 className="text-lg font-bold leading-snug">{f.t}</h3>
                <p className="mt-1 text-sm">{f.d}</p>
              </div>
              <ul className="space-y-3">
                {f.metodos.map(([m, con, da]) => (
                  <li key={m} className="grid items-center gap-x-4 gap-y-1 rounded-[20px] border border-[#CFC8E8] bg-[#F8FAFF] px-6 py-4 md:grid-cols-[1fr_1.35fr_20px_1.35fr]">
                    <h4 className="font-bold">{m}</h4>
                    <p className="text-[15px] leading-snug text-[#52607C]">{con}</p>
                    <ArrowRight className="hidden h-5 w-5 text-[#7352F6] md:block" aria-hidden="true" />
                    <p className="text-[15px] font-semibold leading-snug text-[#5034B8]">{da}</p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <ArrowDown className="mx-auto h-7 w-7 text-[#7352F6]" aria-hidden="true" />
          <p className="rounded-[20px] bg-[#0B1C50] px-6 py-6 text-center text-lg font-bold leading-snug text-white [text-wrap:balance]">
            Oportunidad: practicar el espacio y los términos desde el celular, en sesiones cortas y con respaldo académico
          </p>
        </div>

        {/* Encuesta */}
        <h3 className="mt-20 text-2xl font-bold md:text-3xl">La encuesta: 31 estudiantes en Google Forms</h3>
        <div className="mt-8 grid gap-10 md:grid-cols-[240px_1fr] lg:gap-14">
          <figure className="mx-auto w-full max-w-[240px]">
            <Zoom src={`${D}/encuesta-form.webp`} alt="Formulario de Google «Hábitos de Estudio en Anatomía Humana» con preguntas sobre edad, año de carrera, recursos, dispositivo y frustración" className="rounded-2xl border border-[#CFC8E8]" />
            <figcaption className="mt-2 text-sm leading-snug text-[#52607C]">Formulario «Hábitos de Estudio en Anatomía Humana»</figcaption>
          </figure>
          <div>
            <p className="max-w-2xl text-lg leading-relaxed text-[#52607C]">
              La apliqué en abril de 2026 para conocer hábitos, dificultades y preferencias. El 71 % cursaba primer año y el 83,9 % marcó la probabilidad más alta de usar una app interactiva de anatomía.
            </p>
            <div className="mt-8 grid gap-10 lg:grid-cols-2">
              {GRAFICOS.map(([t, filas]) => (
                <div key={t}>
                  <h4 className="font-bold">{t}</h4>
                  <ul className="mt-4 space-y-3 text-[15px]">
                    {filas.map(([n, v]) => (
                      <li key={n}>
                        <p className="flex justify-between gap-4"><span className="text-[#52607C]">{n}</span><b className="shrink-0 tabular-nums">{pct(v)}</b></p>
                        <span className="mt-1.5 block h-2 overflow-hidden rounded-full bg-[#F0EBFF]" aria-hidden="true"><span className="block h-full rounded-full bg-[#7352F6]" style={{ width: `${v}%` }} /></span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <p className="mt-8 rounded-xl bg-[#F0EBFF] p-4 text-[16px] leading-relaxed">
              <strong className="text-[#5034B8]">Un matiz importante:</strong> lo más valorado fue el buscador, las tarjetas de estudio y los quizzes. La gincana y los desafíos dividieron opiniones.
            </p>
            <p className="mt-3 text-sm text-[#52607C]">En recursos se podía marcar más de una opción. Se muestran las respuestas principales.</p>
          </div>
        </div>

        {/* Terreno */}
        <h3 className="mt-20 text-2xl font-bold md:text-3xl">En terreno: así se aprende hoy</h3>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-[#52607C]">
          En abril de 2026 visité los laboratorios de anatomía de la UV y la PUCV. Ahí se aprende en grupo, con apuntes al lado y piezas que se toman, se giran y se comparan. Ese contacto directo con el volumen es lo que falta al estudiar desde una lámina.
        </p>
        <Galeria fotos={TERRENO} etiqueta="Fotos de las visitas a terreno" />

        {/* Entrevistas */}
        <h3 className="mt-20 text-2xl font-bold md:text-3xl">Tres docentes, tres miradas</h3>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-[#52607C]">
          Resumen de cada entrevista y la decisión de diseño con la que se relaciona.
        </p>
        <ul className="mt-10 grid gap-6 lg:grid-cols-3">
          {DOCENTES.map((p) => (
            <li key={p.k} className="flex flex-col rounded-[20px] border border-[#CFC8E8] bg-[#F8FAFF] p-7">
              <div className="flex items-center gap-4">
                <img src={`${D}/docente-${p.k}.webp`} alt="" width={64} height={64} loading="lazy" className="h-16 w-16 rounded-full object-cover" />
                <div><h4 className="text-lg font-bold leading-tight">{p.n}</h4><p className="mt-1 text-sm leading-snug text-[#52607C]">{p.u}</p></div>
              </div>
              <dl className="mt-6 flex flex-1 flex-col gap-5 text-[16px] leading-relaxed">
                <div><dt className="font-bold">Lo que más cuesta</dt><dd className="mt-1 text-[#52607C]">{p.dificultad}</dd></div>
                <div><dt className="font-bold">Lo que pide</dt><dd className="mt-1 text-[#52607C]">{p.pide}</dd></div>
                <div className="mt-auto rounded-xl bg-[#F0EBFF] p-4"><dt className="font-bold text-[#5034B8]">En ANATO</dt><dd className="mt-1">{p.decision}</dd></div>
              </dl>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Arquitectura() {
  return (
    <section id="arquitectura" className="bg-[#F0EBFF]">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <Ante>Arquitectura de la información</Ante>
        <H2>Todo sale del inicio y cada camino tiene su meta</H2>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#52607C]">
          La barra inferior reúne Inicio, Módulos, Desafío y Atlas. El perfil se abre desde el encabezado y guarda los premios de los otros tres.
        </p>
        <div className="mt-12">
          <div className="mx-auto w-fit rounded-[20px] border border-dashed border-[#7352F6] px-5 py-4">
          <p className="mb-3 text-center text-sm font-semibold text-[#5034B8]">Solo la primera vez</p>
          <ol className="flex flex-col items-center gap-3 text-[15px] font-semibold sm:flex-row">
            {['Splash', 'Inicio de sesión', 'Onboarding'].map((t, i) => (
              <li key={t} className="flex flex-col items-center gap-3 sm:flex-row">
                {i > 0 && <ArrowRight className="h-4 w-4 rotate-90 sm:rotate-0 text-[#7352F6]" aria-hidden="true" />}
                <span className="rounded-xl border border-[#CFC8E8] bg-white px-4 py-2">{t}</span>
              </li>
            ))}
          </ol>
          </div>
          <span className="mx-auto block h-7 w-0.5 bg-[#7352F6]" aria-hidden="true" />
          <div className="mx-auto max-w-sm rounded-[20px] bg-[#0B1C50] px-6 py-5 text-center text-white">
            <h3 className="text-xl font-bold">Inicio</h3>
            <p className="mt-1 text-sm text-[#E4DEFA]">Dónde quedaste y cuál es tu próximo reto</p>
          </div>
          <span className="mx-auto block h-7 w-0.5 bg-[#7352F6]" aria-hidden="true" />
          <span className="mx-auto hidden h-0.5 w-[calc(75%+17px)] bg-[#7352F6] lg:block" aria-hidden="true" />
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SECCIONES.map(([t, pasos, premio]) => (
              <li key={t} className="flex flex-col">
                <span className="mx-auto hidden h-6 w-0.5 bg-[#7352F6] lg:block" aria-hidden="true" />
                <div className="flex flex-1 flex-col rounded-[20px] border border-[#CFC8E8] bg-white p-5">
                  <h3 className="text-lg font-bold text-[#5034B8]">{t}</h3>
                  <ul className="mt-4 space-y-2 text-[15px]">
                    {pasos.map((p) => <li key={p} className="rounded-lg bg-[#F8FAFF] px-3 py-2">{p}</li>)}
                  </ul>
                  <p className={`mt-auto pt-5 text-sm font-bold ${premio ? '' : 'text-[#52607C]'}`}>{premio ? `Premio: ${premio}` : 'Reúne los tres premios'}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function Laboratorio() {
  return (
    <div className="mt-14">
      <h3 className="text-2xl font-bold">La prueba en laboratorio</h3>
      <p className="mt-3 max-w-2xl text-[16px] leading-relaxed text-[#52607C]">
        El 16 de noviembre de 2026, 15 estudiantes hicieron las misiones en los computadores de INACAP, en dos grupos.
      </p>
      <Galeria fotos={LAB.map(([alt, cap], i) => foto(`lab-${i + 1}`, 3 / 4, alt, cap))} etiqueta="Fotos de la prueba en laboratorio" />
    </div>
  );
}
