'use client';

import { useState, useEffect, useRef } from 'react';
import { Play, RotateCcw, Trophy, Sparkles, ArrowUp, ArrowDown, ArrowLeft, ArrowRight } from 'lucide-react';

const GRID_SIZE = 20;
const CELL_SIZE = 20;
const INITIAL_SPEED = 120;

export default function SnakeGame() {
  const canvasRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isGameOver, setIsGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);

  // Game internal mutable state held in refs to avoid re-binding loops
  const stateRef = useRef({
    snake: [
      { x: 10, y: 10 },
      { x: 10, y: 11 },
      { x: 10, y: 12 },
    ],
    direction: { x: 0, y: -1 },
    nextDirection: { x: 0, y: -1 },
    food: { x: 5, y: 5 },
    speed: INITIAL_SPEED,
    particles: [],
  });

  // Load high score from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem('snake_game_high_score');
      if (saved) setHighScore(parseInt(saved, 10));
    } catch (e) {
      // Ignore
    }
  }, []);

  const spawnFood = (snake) => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      const onSnake = snake.some((seg) => seg.x === newFood.x && seg.y === newFood.y);
      if (!onSnake) break;
    }
    return newFood;
  };

  const createParticles = (x, y) => {
    const particles = [];
    for (let i = 0; i < 10; i++) {
      particles.push({
        x: x * CELL_SIZE + CELL_SIZE / 2,
        y: y * CELL_SIZE + CELL_SIZE / 2,
        vx: (Math.random() - 0.5) * 4,
        vy: (Math.random() - 0.5) * 4,
        life: 1,
        color: Math.random() > 0.5 ? '#2EE6FF' : '#10B981',
      });
    }
    return particles;
  };

  const resetGame = () => {
    const initialSnake = [
      { x: 10, y: 10 },
      { x: 10, y: 11 },
      { x: 10, y: 12 },
    ];
    stateRef.current = {
      snake: initialSnake,
      direction: { x: 0, y: -1 },
      nextDirection: { x: 0, y: -1 },
      food: spawnFood(initialSnake),
      speed: INITIAL_SPEED,
      particles: [],
    };
    setScore(0);
    setIsGameOver(false);
    setIsPlaying(true);
  };

  // Keyboard controls listener
  useEffect(() => {
    const handleKeyDown = (e) => {
      const { direction } = stateRef.current;
      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          if (direction.y === 0) stateRef.current.nextDirection = { x: 0, y: -1 };
          e.preventDefault();
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          if (direction.y === 0) stateRef.current.nextDirection = { x: 0, y: 1 };
          e.preventDefault();
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          if (direction.x === 0) stateRef.current.nextDirection = { x: -1, y: 0 };
          e.preventDefault();
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          if (direction.x === 0) stateRef.current.nextDirection = { x: 1, y: 0 };
          e.preventDefault();
          break;
        case ' ':
          if (!isPlaying && !isGameOver) resetGame();
          e.preventDefault();
          break;
        default:
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isPlaying, isGameOver]);

  // Main game loop
  useEffect(() => {
    if (!isPlaying || isGameOver) return;

    let timeoutId;
    let animationFrameId;

    const gameTick = () => {
      const s = stateRef.current;
      s.direction = s.nextDirection;

      const head = {
        x: s.snake[0].x + s.direction.x,
        y: s.snake[0].y + s.direction.y,
      };

      // Check collision with walls
      if (head.x < 0 || head.x >= GRID_SIZE || head.y < 0 || head.y >= GRID_SIZE) {
        setIsGameOver(true);
        setIsPlaying(false);
        return;
      }

      // Check collision with self
      if (s.snake.some((seg) => seg.x === head.x && seg.y === head.y)) {
        setIsGameOver(true);
        setIsPlaying(false);
        return;
      }

      const newSnake = [head, ...s.snake];

      // Check food
      if (head.x === s.food.x && head.y === s.food.y) {
        const newScore = score + 10;
        setScore(newScore);
        if (newScore > highScore) {
          setHighScore(newScore);
          try {
            localStorage.setItem('snake_game_high_score', newScore.toString());
          } catch (e) {}
        }
        s.particles = [...s.particles, ...createParticles(head.x, head.y)];
        s.food = spawnFood(newSnake);
        s.speed = Math.max(60, INITIAL_SPEED - Math.floor(newScore / 40) * 10);
      } else {
        newSnake.pop();
      }

      s.snake = newSnake;

      timeoutId = setTimeout(gameTick, s.speed);
    };

    timeoutId = setTimeout(gameTick, stateRef.current.speed);

    // Canvas render loop at 60 FPS
    const render = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const s = stateRef.current;

      // Clear background
      ctx.fillStyle = '#060A10';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw cyber grid
      ctx.strokeStyle = 'rgba(31, 42, 61, 0.35)';
      ctx.lineWidth = 1;
      for (let i = 0; i <= GRID_SIZE; i++) {
        ctx.beginPath();
        ctx.moveTo(i * CELL_SIZE, 0);
        ctx.lineTo(i * CELL_SIZE, canvas.height);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(0, i * CELL_SIZE);
        ctx.lineTo(canvas.width, i * CELL_SIZE);
        ctx.stroke();
      }

      // Draw food (glowing orb)
      const fx = s.food.x * CELL_SIZE + CELL_SIZE / 2;
      const fy = s.food.y * CELL_SIZE + CELL_SIZE / 2;
      const rad = CELL_SIZE / 2 - 2;

      ctx.save();
      ctx.shadowBlur = 15;
      ctx.shadowColor = '#10B981';
      ctx.fillStyle = '#10B981';
      ctx.beginPath();
      ctx.arc(fx, fy, rad, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Draw particles
      s.particles = s.particles.filter((p) => p.life > 0);
      for (const p of s.particles) {
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.life;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
        ctx.fill();
        p.x += p.vx;
        p.y += p.vy;
        p.life -= 0.05;
      }
      ctx.globalAlpha = 1;

      // Draw snake
      s.snake.forEach((seg, i) => {
        const isHead = i === 0;
        ctx.save();
        if (isHead) {
          ctx.shadowBlur = 12;
          ctx.shadowColor = '#2EE6FF';
          ctx.fillStyle = '#2EE6FF';
        } else {
          const ratio = (s.snake.length - i) / s.snake.length;
          ctx.fillStyle = `rgba(46, 230, 255, ${0.4 + ratio * 0.5})`;
        }

        const padding = 1.5;
        const x = seg.x * CELL_SIZE + padding;
        const y = seg.y * CELL_SIZE + padding;
        const size = CELL_SIZE - padding * 2;
        const r = isHead ? 6 : 4;

        ctx.beginPath();
        ctx.roundRect(x, y, size, size, r);
        ctx.fill();
        ctx.restore();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      clearTimeout(timeoutId);
      cancelAnimationFrame(animationFrameId);
    };
  }, [isPlaying, isGameOver, score, highScore]);

  // Initial draw when mounted or stopped
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#060A10';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = 'rgba(31, 42, 61, 0.35)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= GRID_SIZE; i++) {
      ctx.beginPath();
      ctx.moveTo(i * CELL_SIZE, 0);
      ctx.lineTo(i * CELL_SIZE, canvas.height);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(0, i * CELL_SIZE);
      ctx.lineTo(canvas.width, i * CELL_SIZE);
      ctx.stroke();
    }
  }, []);

  const handleDPad = (dir) => {
    const { direction } = stateRef.current;
    if (dir === 'up' && direction.y === 0) stateRef.current.nextDirection = { x: 0, y: -1 };
    if (dir === 'down' && direction.y === 0) stateRef.current.nextDirection = { x: 0, y: 1 };
    if (dir === 'left' && direction.x === 0) stateRef.current.nextDirection = { x: -1, y: 0 };
    if (dir === 'right' && direction.x === 0) stateRef.current.nextDirection = { x: 1, y: 0 };
  };

  return (
    <div className="flex flex-col items-center bg-[#0B0F17] border border-[#1F2A3D] rounded-2xl p-6 sm:p-8 max-w-xl mx-auto shadow-2xl relative overflow-hidden">
      {/* HUD Header */}
      <div className="w-full flex items-center justify-between mb-5 border-b border-[#1F2A3D]/70 pb-4">
        <div className="flex items-center gap-3">
          <span className="w-2.5 h-2.5 rounded-full bg-[#2EE6FF] animate-pulse shadow-[0_0_8px_#2EE6FF]" />
          <span className="text-xs font-mono font-bold tracking-widest text-white uppercase">
            ARCADE_VÍBORA_V2.0
          </span>
        </div>
        <div className="flex items-center gap-4 text-xs font-mono">
          <div className="flex items-center gap-1.5 text-[#CBD5E1]">
            <Sparkles className="w-3.5 h-3.5 text-[#2EE6FF]" />
            <span>SCORE: <strong className="text-white text-sm">{score}</strong></span>
          </div>
          <div className="flex items-center gap-1.5 text-[#F59E0B]">
            <Trophy className="w-3.5 h-3.5" />
            <span>RECORD: <strong className="text-white text-sm">{highScore}</strong></span>
          </div>
        </div>
      </div>

      {/* Canvas Screen */}
      <div className="relative rounded-xl overflow-hidden border border-[#2EE6FF]/30 shadow-[0_0_30px_rgba(46,230,255,0.15)]">
        <canvas
          ref={canvasRef}
          width={GRID_SIZE * CELL_SIZE}
          height={GRID_SIZE * CELL_SIZE}
          className="block max-w-full h-auto bg-[#060A10]"
        />

        {/* Start / Game Over Overlay */}
        {(!isPlaying || isGameOver) && (
          <div className="absolute inset-0 bg-[#060A10]/85 backdrop-blur-sm flex flex-col items-center justify-center p-6 text-center">
            {isGameOver ? (
              <>
                <div className="text-red-400 font-mono font-extrabold text-2xl tracking-widest mb-2 animate-bounce">
                  GAME OVER
                </div>
                <p className="text-xs text-[#94A3B8] font-mono mb-4">
                  Puntaje alcanzado: <strong className="text-white">{score}</strong> pts
                </p>
                <button
                  onClick={resetGame}
                  className="px-6 py-2.5 rounded-xl bg-[#2EE6FF] hover:bg-[#20c5dc] text-[#06080C] font-extrabold text-xs uppercase tracking-wider flex items-center gap-2 shadow-[0_0_20px_rgba(46,230,255,0.4)] transition-all transform hover:scale-105"
                >
                  <RotateCcw className="w-4 h-4" />
                  Jugar de Nuevo
                </button>
              </>
            ) : (
              <>
                <div className="text-[#2EE6FF] font-mono font-extrabold text-xl tracking-widest mb-2">
                  RETRO SNAKE GAME
                </div>
                <p className="text-xs text-[#94A3B8] max-w-xs mb-5 font-mono">
                  Usa las flechas del teclado o los controles en pantalla para devorar los orbes de energía.
                </p>
                <button
                  onClick={resetGame}
                  className="px-6 py-2.5 rounded-xl bg-[#2EE6FF] hover:bg-[#20c5dc] text-[#06080C] font-extrabold text-xs uppercase tracking-wider flex items-center gap-2 shadow-[0_0_20px_rgba(46,230,255,0.4)] transition-all transform hover:scale-105"
                >
                  <Play className="w-4 h-4 fill-current" />
                  Iniciar Juego
                </button>
              </>
            )}
          </div>
        )}
      </div>

      {/* Virtual D-Pad (Touch / Mobile) */}
      <div className="mt-6 flex flex-col items-center gap-1.5 sm:hidden">
        <button
          onClick={() => handleDPad('up')}
          className="w-12 h-12 rounded-xl bg-[#121824] border border-[#1F2A3D] text-[#2EE6FF] active:bg-[#2EE6FF]/20 flex items-center justify-center shadow-md"
          aria-label="Arriba"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
        <div className="flex gap-2">
          <button
            onClick={() => handleDPad('left')}
            className="w-12 h-12 rounded-xl bg-[#121824] border border-[#1F2A3D] text-[#2EE6FF] active:bg-[#2EE6FF]/20 flex items-center justify-center shadow-md"
            aria-label="Izquierda"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <button
            onClick={() => handleDPad('down')}
            className="w-12 h-12 rounded-xl bg-[#121824] border border-[#1F2A3D] text-[#2EE6FF] active:bg-[#2EE6FF]/20 flex items-center justify-center shadow-md"
            aria-label="Abajo"
          >
            <ArrowDown className="w-5 h-5" />
          </button>
          <button
            onClick={() => handleDPad('right')}
            className="w-12 h-12 rounded-xl bg-[#121824] border border-[#1F2A3D] text-[#2EE6FF] active:bg-[#2EE6FF]/20 flex items-center justify-center shadow-md"
            aria-label="Derecha"
          >
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Footer controls hint */}
      <div className="mt-5 text-[11px] font-mono text-[#64748B] flex items-center gap-4">
        <span>🎮 Controles: Flechas o W A S D</span>
        <span>•</span>
        <span>Espacio: Iniciar</span>
      </div>
    </div>
  );
}
