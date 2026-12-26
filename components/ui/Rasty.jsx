'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MessageSquare,
  X,
  Sparkles,
  Send,
  Heart,
  Smile,
  GripHorizontal,
  Bot,
  RotateCcw,
  Minimize2,
} from 'lucide-react';

/* ============================================================
   CHATBOT KNOWLEDGE ENGINE
   Lógica sencilla con coincidencia por palabras clave
   ============================================================ */

function getRastyResponse(userMsg, mood) {
  const clean = userMsg.toLowerCase().trim();

  // Saludos
  if (/^(hola|hey|buenas|buenos d[ií]as|buenas tardes|que tal|saludos|hello|hi)/i.test(clean)) {
    return {
      text: '¡Hola a bordo! 🐺✈️ Soy Rasty, copiloto de Roberto. ¿En qué te puedo ayudar hoy?',
      mood: 'happy',
    };
  }

  // Cómo estás / estado de ánimo
  if (/(c[oó]mo est[aá]s|c[oó]mo te sientes|qu[eé] tal est[aá]s|c[oó]mo va)/i.test(clean)) {
    const moodsText = {
      loving: '¡Me siento super mimado y lleno de energía gracias a tus caricias! 🥰❤️',
      happy: '¡De maravilla! Con el cielo despejado y listo para despegar a nuevos proyectos. ✈️✨',
      excited: '¡Con toda la energía! Listo para inspeccionar píxeles y revisar código limpio. 🚀',
      normal: '¡Todo en orden en la cabina de mando! Listo para ayudarte a navegar el portafolio. 🐺',
    };
    return {
      text: moodsText[mood] || '¡Excelente y listo para volar! ✈️',
      mood: 'happy',
    };
  }

  // Qué haces / función / misión
  if (/(qu[eé] haces|cu[aá]l es tu misi[oó]n|a qu[eé] te dedicas|qui[eé]n eres)/i.test(clean)) {
    return {
      text: 'Soy el copiloto oficial de Roberto Munizaga. Mi misión es velar por la buena onda, asegurar que cada experiencia UX sea suave y que ningún bug nos dé turbulencias en pleno vuelo. 🐾🛠️',
      mood: 'excited',
    };
  }

  // Roberto / quién es él
  if (/(roberto|dise[nñ]ador|qui[eé]n es|perfil|experiencia)/i.test(clean)) {
    return {
      text: 'Roberto es Diseñador UX/UI & Desarrollador Front-end. Diseña productos digitales intuitivos, accesibles y con código moderno como React, Vue y Tailwind CSS. ¡Un gran capitán! 🎨💻',
      mood: 'happy',
    };
  }

  // Proyectos / trabajos
  if (/(proyecto|proyectos|plansat|revo|trabajo|portafolio|casos)/i.test(clean)) {
    return {
      text: 'Hay seis casos: ANATO (app para aprender anatomía, su proyecto de título), Appaño (app para reportar violencia de género), CEDRES UV (identidad y sitio institucional), PLANSAT (datos de incendios testeados en Maze), ION CHILE (marca y landing) y REVO (app de reciclaje). ¡Están en la sección Proyectos! 📱✨',
      mood: 'excited',
    };
  }

  // Contacto / contratar
  if (/(contacto|escribir|correo|email|contratar|reuni[oó]n|cotizar)/i.test(clean)) {
    return {
      text: '¡Genial! Puedes usar el formulario de "Trabajemos Juntos" al final de la página o escribir directo a r.munizaga.d@gmail.com. ¡Roberto responde rapidísimo! 📬',
      mood: 'happy',
    };
  }

  // Currículum / CV
  if (/(cv|curr[ií]culum|descargar cv|resumen)/i.test(clean)) {
    return {
      text: 'Puedes descargar el Currículum Vitae de Roberto desde la tarjeta al final del sitio o haciendo clic en el botón de descarga en el formulario. 📄✨',
      mood: 'happy',
    };
  }

  // Afecto / caricias / amor
  if (/(te quiero|lindo|hermoso|tierno|buen chico|acariciar|caricia|amor|abrazo)/i.test(clean)) {
    return {
      text: '¡Awww! ¡Prrrrr! Me encantan los mimos. ¡Eres de mi tripulación favorita! 🐺💖🐾',
      mood: 'loving',
      heart: true,
    };
  }

  // Chiste / broma
  if (/(chiste|broma|cu[eé]ntame algo|secreto)/i.test(clean)) {
    return {
      text: '¿Por qué los programadores prefieren el modo oscuro? ¡Porque la luz atrae a los bichos (bugs)! 😂✈️',
      mood: 'happy',
    };
  }

  // Fallback por defecto
  return {
    text: `¡Interesante! Como soy un lobo copiloto, entiendo mucho de diseño UX, proyectos de Roberto y caricias. Pregúntame sobre sus proyectos, servicios o dale clic a mi chaqueta de piloto. 🐺✈️`,
    mood: 'normal',
  };
}

export default function Rasty({
  className = '',
  initialExpanded = false,
}) {
  const [isOpen, setIsOpen] = useState(initialExpanded);
  const [mood, setMood] = useState('normal'); // 'normal' | 'happy' | 'excited' | 'loving'
  const [affection, setAffection] = useState(60);
  const [hearts, setHearts] = useState([]);
  const [isPetting, setIsPetting] = useState(false);
  const [activeTab, setActiveTab] = useState('chat'); // 'chat' | 'pet'

  // Chatbot State
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'rasty',
      text: '¡Hola! Soy Rasty, el copiloto lobo de Roberto. 🐺✈️ ¿En qué te puedo ayudar hoy?',
      time: 'Ahora',
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatScrollRef = useRef(null);

  // Auto-scroll chat
  useEffect(() => {
    if (chatScrollRef.current) {
      chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight;
    }
  }, [messages, isTyping, isOpen]);

  // Spawn floating heart particles
  const spawnHearts = (count = 3) => {
    const newHearts = [];
    for (let i = 0; i < count; i++) {
      newHearts.push({
        id: Date.now() + Math.random(),
        x: (Math.random() - 0.5) * 80,
        y: -10 - Math.random() * 40,
        scale: 0.8 + Math.random() * 0.6,
      });
    }
    setHearts((prev) => [...prev, ...newHearts]);

    setTimeout(() => {
      setHearts((prev) => prev.filter((h) => !newHearts.find((nh) => nh.id === h.id)));
    }, 1200);
  };

  // Pet action (Acariciar)
  const handlePet = () => {
    setIsPetting(true);
    setMood('loving');
    setAffection((prev) => Math.min(100, prev + 10));
    spawnHearts(4);

    const petResponses = [
      '¡Prrrrr! ¡Qué ricas caricias detrás de las orejas! 🐺💖',
      '¡Wuuuf! Estado de ánimo: ¡100% mimado y feliz! 🥰',
      '¡Mover la colita a máxima potencia! Eres el mejor copiloto. ✨🐾',
      '¡Ronroneo sónico en marcha! Gracias por el cariño. ✈️❤️',
    ];
    const randomPetReply = petResponses[Math.floor(Math.random() * petResponses.length)];

    // Send affection message to chat
    setMessages((prev) => [
      ...prev,
      {
        id: Date.now(),
        sender: 'rasty',
        text: randomPetReply,
        time: 'Ahora',
      },
    ]);

    setTimeout(() => {
      setIsPetting(false);
    }, 600);
  };

  // Send message handler
  const handleSendMessage = (textToSend) => {
    const text = (textToSend || inputText).trim();
    if (!text) return;

    // Add user message
    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text,
      time: 'Ahora',
    };
    setMessages((prev) => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);

    // Bot response after short natural delay
    setTimeout(() => {
      const response = getRastyResponse(text, mood);
      setMood(response.mood);
      if (response.heart) {
        spawnHearts(3);
        setAffection((prev) => Math.min(100, prev + 8));
      }

      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: 'rasty',
          text: response.text,
          time: 'Ahora',
        },
      ]);
      setIsTyping(false);
    }, 450);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  // Quick prompt chip suggestions
  const QUICK_PROMPTS = [
    '👋 Hola Rasty',
    '✨ ¿Cómo estás?',
    '💼 Sobre Roberto',
    '📱 ¿Qué proyectos hay?',
    '❤️ Acariciar a Rasty',
  ];

  return (
    <>
      <AnimatePresence>
        {!isOpen ? (
          /* ============================================================
             BOTÓN PLEGADO (Pill Flotante en la esquina inferior izquierda)
             ============================================================ */
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className={`fixed bottom-6 left-6 z-50 select-none ${className}`}
          >
            <button
              type="button"
              onClick={() => setIsOpen(true)}
              className="group relative flex items-center gap-3 bg-[#0E1624] border border-[#2EE6FF]/60 hover:border-[#2EE6FF] text-white px-4 py-2.5 rounded-full shadow-2xl hover:shadow-[0_0_25px_rgba(46,230,255,0.4)] transition-all duration-300 cursor-pointer"
              aria-label="Abrir asistente Rasty"
            >
              {/* Mini Avatar con pulso */}
              <div className="relative w-8 h-8 rounded-full overflow-hidden bg-[#101820] border border-[#2EE6FF]/50 flex items-center justify-center shrink-0">
                <img
                  src="/rasty.gif"
                  alt="Rasty miniatura"
                  className="w-full h-full object-cover object-top scale-150 group-hover:scale-175 transition-transform duration-300"
                />
              </div>

              <div className="hidden text-left sm:block">
                <span className="block text-xs font-bold tracking-wide text-[#E2E8F0] group-hover:text-[#2EE6FF] transition-colors">
                  Saludar a Rasty 👋
                </span>
                <span className="block text-[10px] text-[#64748B] font-mono leading-none">
                  Copiloto &amp; Chatbot
                </span>
              </div>

              {/* Cyan indicator badge */}
              <span className="relative flex h-2.5 w-2.5 ml-1">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#2EE6FF] opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#2EE6FF]" />
              </span>
            </button>
          </motion.div>
        ) : (
          /* ============================================================
             VENTANA EXPANDIDA COMPLETA: MASCOTA VIRTUAL + CHATBOT
             (Con soporte nativo de Drag and Drop)
             ============================================================ */
          <motion.div
            drag
            dragMomentum={false}
            dragConstraints={{ left: -300, right: 300, top: -400, bottom: 20 }}
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className={`fixed bottom-6 left-6 z-50 w-[340px] sm:w-[370px] max-w-[calc(100vw-32px)] bg-[#0C121D]/95 backdrop-blur-xl border border-[#2EE6FF]/40 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.7)] overflow-hidden flex flex-col font-sans select-none ${className}`}
          >
            {/* Top Bar: Handle de Arrastre (Drag) & Controles */}
            <div className="bg-[#0E1624] px-4 py-3 border-b border-[#1F2A3D] flex items-center justify-between cursor-grab active:cursor-grabbing">
              <div className="flex items-center gap-2">
                <GripHorizontal className="w-4 h-4 text-[#64748B]" />
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#2EE6FF] animate-pulse" />
                  <span className="text-xs font-extrabold uppercase tracking-wider text-white">
                    Rasty Copiloto
                  </span>
                  <span className="text-[10px] bg-[#2EE6FF]/15 text-[#2EE6FF] px-2 py-0.5 rounded-full font-mono border border-[#2EE6FF]/30">
                    {mood === 'loving' ? '💖 Cariñoso' : mood === 'happy' ? '😊 Feliz' : '✈️ En Vuelo'}
                  </span>
                </div>
              </div>

              {/* Botones de acción superior */}
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="w-7 h-7 rounded-full bg-[#1A2634] hover:bg-rose-500/80 text-[#94A3B8] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                  title="Plegar / Minimizar"
                >
                  <Minimize2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Avatar & Petting Playground Area */}
            <div className="relative bg-gradient-to-b from-[#111927] to-[#0A0E17] p-4 flex items-center justify-between border-b border-[#1F2A3D]/70 overflow-hidden">
              {/* Subtle ambient glow behind avatar */}
              <div className="absolute left-12 top-1/2 -translate-y-1/2 w-28 h-28 bg-[#2EE6FF]/15 rounded-full blur-2xl pointer-events-none" />

              {/* Avatar Interactivo con Caricias */}
              <div
                onClick={handlePet}
                onMouseEnter={() => setMood('happy')}
                className="relative cursor-pointer group flex items-center justify-center"
                title="¡Haz clic o pasa el cursor para acariciar a Rasty!"
              >
                {/* Heart Particles */}
                <div className="absolute inset-0 pointer-events-none overflow-visible">
                  {hearts.map((h) => (
                    <motion.div
                      key={h.id}
                      initial={{ opacity: 1, scale: 0.5, x: 0, y: 0 }}
                      animate={{ opacity: 0, scale: h.scale, x: h.x, y: h.y - 40 }}
                      transition={{ duration: 1, ease: 'easeOut' }}
                      className="absolute left-1/2 top-1/3 text-rose-400 text-lg"
                    >
                      ❤️
                    </motion.div>
                  ))}
                </div>

                {/* Animated Mascot Image */}
                <motion.div
                  animate={
                    isPetting
                      ? { scale: [1, 1.12, 0.98, 1.05, 1], rotate: [0, -4, 4, -2, 0] }
                      : { scale: 1, rotate: 0 }
                  }
                  transition={{ duration: 0.5 }}
                  className="relative"
                >
                  <img
                    src="/rasty.gif"
                    alt="Rasty saludando"
                    width={100}
                    height={160}
                    className="w-[90px] h-auto drop-shadow-[0_8px_20px_rgba(46,230,255,0.25)] group-hover:scale-105 transition-transform duration-200"
                  />
                </motion.div>
              </div>

              {/* Status & Pet Stats Side */}
              <div className="flex-1 pl-4 flex flex-col justify-center">
                <div className="flex items-center gap-1.5 mb-1 text-xs font-bold text-white">
                  <span>Mascota Virtual</span>
                  <Heart className="w-3.5 h-3.5 text-rose-400 fill-rose-400 animate-pulse" />
                </div>
                <p className="text-[11px] text-[#94A3B8] leading-tight mb-2.5">
                  Haz clic sobre Rasty para acariciarlo o dale amor.
                </p>

                {/* Barra de Afecto */}
                <div className="w-full bg-[#1A2634] rounded-full h-2 mb-2 overflow-hidden border border-[#2EE6FF]/20">
                  <motion.div
                    className="bg-gradient-to-r from-[#2EE6FF] to-pink-500 h-full rounded-full"
                    animate={{ width: `${affection}%` }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
                <div className="flex items-center justify-between text-[10px] font-mono text-[#64748B]">
                  <span>Afecto</span>
                  <span className="text-[#2EE6FF] font-bold">{affection}%</span>
                </div>

                {/* Quick Pet Button */}
                <button
                  type="button"
                  onClick={handlePet}
                  className="mt-2.5 inline-flex items-center justify-center gap-1.5 bg-[#2EE6FF]/10 hover:bg-[#2EE6FF]/20 border border-[#2EE6FF]/40 text-[#2EE6FF] hover:text-white py-1.5 px-3 rounded-xl text-[11px] font-bold transition-all cursor-pointer"
                >
                  <Heart className="w-3 h-3 fill-current" />
                  <span>¡Acariciar!</span>
                </button>
              </div>
            </div>

            {/* Chat Messages History Panel */}
            <div
              ref={chatScrollRef}
              className="p-3.5 space-y-2.5 max-h-[220px] overflow-y-auto bg-[#080D14]/90 scroll-smooth border-b border-[#1F2A3D]/70 text-xs"
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex items-start gap-2 ${
                    msg.sender === 'user' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  {msg.sender === 'rasty' && (
                    <div className="w-6 h-6 rounded-full overflow-hidden bg-[#101820] border border-[#2EE6FF]/40 shrink-0 mt-0.5">
                      <img
                        src="/rasty.gif"
                        alt="Rasty"
                        className="w-full h-full object-cover object-top scale-150"
                      />
                    </div>
                  )}

                  <div
                    className={`max-w-[80%] rounded-2xl px-3.5 py-2 leading-relaxed shadow-sm ${
                      msg.sender === 'user'
                        ? 'bg-[#2EE6FF] text-[#06080C] font-medium rounded-tr-xs'
                        : 'bg-[#131D2C] border border-[#1F2A3D] text-[#F1F5F9] rounded-tl-xs'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}

              {/* Typing indicator */}
              {isTyping && (
                <div className="flex items-center gap-2 text-[#94A3B8]">
                  <div className="w-6 h-6 rounded-full overflow-hidden bg-[#101820] border border-[#2EE6FF]/40 shrink-0">
                    <img
                      src="/rasty.gif"
                      alt="Rasty"
                      className="w-full h-full object-cover object-top scale-150"
                    />
                  </div>
                  <div className="bg-[#131D2C] border border-[#1F2A3D] rounded-2xl px-3 py-1.5 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#2EE6FF] animate-bounce" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#2EE6FF] animate-bounce [animation-delay:0.15s]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#2EE6FF] animate-bounce [animation-delay:0.3s]" />
                  </div>
                </div>
              )}
            </div>

            {/* Quick Prompt Chips */}
            <div className="px-3 pt-2 pb-1 bg-[#0A0E16] flex items-center gap-1.5 overflow-x-auto no-scrollbar whitespace-nowrap">
              {QUICK_PROMPTS.map((p, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    if (p.includes('Acariciar')) {
                      handlePet();
                    } else {
                      handleSendMessage(p.replace(/^[^\s]+\s/, ''));
                    }
                  }}
                  className="bg-[#121A26] hover:bg-[#2EE6FF]/15 border border-[#1F2A3D] hover:border-[#2EE6FF]/50 text-[#CBD5E1] hover:text-[#2EE6FF] px-2.5 py-1 rounded-full text-[10px] font-medium transition-all shrink-0 cursor-pointer"
                >
                  {p}
                </button>
              ))}
            </div>

            {/* Chat Input & Send Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="bg-[#0A0E16] p-2.5 flex items-center gap-2"
            >
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Escribe un mensaje a Rasty..."
                className="flex-1 bg-[#121A26] border border-[#1F2A3D] focus:border-[#2EE6FF] rounded-xl px-3.5 py-2 text-xs text-white placeholder-[#64748B] outline-none transition-colors"
              />
              <button
                type="submit"
                disabled={!inputText.trim()}
                className="w-8 h-8 rounded-xl bg-[#2EE6FF] hover:bg-[#00F0FF] disabled:opacity-40 disabled:hover:bg-[#2EE6FF] text-[#06080C] flex items-center justify-center transition-all cursor-pointer shrink-0 shadow-[0_0_12px_rgba(46,230,255,0.3)]"
                aria-label="Enviar mensaje"
              >
                <Send className="w-3.5 h-3.5 stroke-[2.5]" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
