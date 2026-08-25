import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Activity, Play, RotateCcw, Pause } from 'lucide-react';
import { useGame } from '../context/GameContext';
import { soundManager } from '../utils/sound';

const GRID_SIZE = 20;

export const SnakeGame: React.FC<{ gameId: string }> = ({ gameId }) => {
  const { updateScore } = useGame();
  const [snake, setSnake] = useState<{ x: number; y: number }[]>([
    { x: 10, y: 10 },
    { x: 10, y: 11 },
  ]);
  const [food, setFood] = useState<{ x: number; y: number }>({ x: 5, y: 5 });
  const [direction, setDirection] = useState<'UP' | 'DOWN' | 'LEFT' | 'RIGHT'>('UP');
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isGameOver, setIsGameOver] = useState(false);
  const [score, setScore] = useState(0);

  const spawnFood = useCallback(() => {
    return {
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE),
    };
  }, []);

  const startGame = () => {
    soundManager.playClick();
    setSnake([{ x: 10, y: 10 }, { x: 10, y: 11 }]);
    setFood(spawnFood());
    setDirection('UP');
    setScore(0);
    setIsPlaying(true);
    setIsPaused(false);
    setIsGameOver(false);
  };

  const handleKeyPress = useCallback((e: KeyboardEvent) => {
    if (!isPlaying || isPaused) return;
    if (['ArrowUp', 'KeyW'].includes(e.code) && direction !== 'DOWN') { setDirection('UP'); e.preventDefault(); }
    if (['ArrowDown', 'KeyS'].includes(e.code) && direction !== 'UP') { setDirection('DOWN'); e.preventDefault(); }
    if (['ArrowLeft', 'KeyA'].includes(e.code) && direction !== 'RIGHT') { setDirection('LEFT'); e.preventDefault(); }
    if (['ArrowRight', 'KeyD'].includes(e.code) && direction !== 'LEFT') { setDirection('RIGHT'); e.preventDefault(); }
  }, [isPlaying, isPaused, direction]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [handleKeyPress]);

  useEffect(() => {
    if (!isPlaying || isPaused || isGameOver) return;

    const interval = setInterval(() => {
      setSnake(prevSnake => {
        const head = { ...prevSnake[0] };
        if (direction === 'UP') head.y -= 1;
        if (direction === 'DOWN') head.y += 1;
        if (direction === 'LEFT') head.x -= 1;
        if (direction === 'RIGHT') head.x += 1;

        // Check wall collision
        if (head.x < 0 || head.x >= GRID_SIZE || head.y < 0 || head.y >= GRID_SIZE) {
          setIsGameOver(true);
          setIsPlaying(false);
          soundManager.playLose();
          updateScore(gameId, score, 25);
          return prevSnake;
        }

        // Check self collision
        if (prevSnake.some(segment => segment.x === head.x && segment.y === head.y)) {
          setIsGameOver(true);
          setIsPlaying(false);
          soundManager.playLose();
          updateScore(gameId, score, 25);
          return prevSnake;
        }

        const newSnake = [head, ...prevSnake];

        // Check food collision
        if (head.x === food.x && head.y === food.y) {
          soundManager.playCoin();
          setScore(s => s + 10);
          setFood(spawnFood());
        } else {
          newSnake.pop();
        }

        return newSnake;
      });
    }, 120);

    return () => clearInterval(interval);
  }, [isPlaying, isPaused, isGameOver, direction, food, score, gameId, spawnFood, updateScore]);

  return (
    <div className="text-center space-y-4 max-w-md mx-auto">
      <div className="flex items-center justify-between bg-slate-800 px-4 py-2.5 rounded-2xl border border-slate-700 text-sm font-bold text-white">
        <span>Score: <strong className="text-cyan-400">{score}</strong></span>
        {isPlaying && (
          <button
            onClick={() => setIsPaused(!isPaused)}
            className="px-3 py-1 bg-slate-700 hover:bg-slate-650 rounded-xl text-xs flex items-center gap-1"
          >
            <Pause className="w-3.5 h-3.5" /> {isPaused ? 'Resume' : 'Pause'}
          </button>
        )}
      </div>

      <div className="relative w-80 h-80 mx-auto bg-slate-950 border-2 border-slate-700 rounded-2xl grid grid-cols-20 grid-rows-20 overflow-hidden shadow-inner">
        {/* Render grid cells */}
        {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, idx) => {
          const x = idx % GRID_SIZE;
          const y = Math.floor(idx / GRID_SIZE);
          const isSnake = snake.some(s => s.x === x && s.y === y);
          const isHead = snake[0].x === x && snake[0].y === y;
          const isFood = food.x === x && food.y === y;

          return (
            <div
              key={idx}
              className={`w-full h-full ${
                isHead ? 'bg-cyan-400 rounded-sm shadow-md shadow-cyan-400/50' :
                isSnake ? 'bg-cyan-600 rounded-sm' :
                isFood ? 'bg-rose-500 rounded-full animate-pulse shadow-md shadow-rose-500/50' :
                ''
              }`}
            />
          );
        })}

        {!isPlaying && !isGameOver && (
          <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm flex flex-col items-center justify-center p-6 text-center">
            <Activity className="w-12 h-12 text-cyan-400 mb-4 animate-bounce" />
            <h3 className="text-xl font-bold text-white mb-2">Classic Snake</h3>
            <p className="text-xs text-slate-400 mb-6">Use Arrow Keys or WASD to guide the glowing snake.</p>
            <button
              onClick={startGame}
              className="px-6 py-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-xl shadow-lg shadow-cyan-500/25 flex items-center gap-2"
            >
              <Play className="w-4 h-4 fill-slate-950" /> Start Game
            </button>
          </div>
        )}

        {isGameOver && (
          <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-sm flex flex-col items-center justify-center p-6 text-center">
            <h3 className="text-2xl font-black text-rose-400 mb-2">Game Over</h3>
            <p className="text-sm text-slate-300 mb-6">Final Score: <strong className="text-white">{score}</strong></p>
            <button
              onClick={startGame}
              className="px-6 py-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-xl shadow-lg shadow-cyan-500/25 flex items-center gap-2"
            >
              <RotateCcw className="w-4 h-4" /> Play Again
            </button>
          </div>
        )}
      </div>

      {/* Mobile touch controls */}
      <div className="grid grid-cols-3 gap-2 max-w-[220px] mx-auto sm:hidden pt-2">
        <div />
        <button onClick={() => direction !== 'DOWN' && setDirection('UP')} className="p-3 bg-slate-800 rounded-xl text-white font-bold">⬆️</button>
        <div />
        <button onClick={() => direction !== 'RIGHT' && setDirection('LEFT')} className="p-3 bg-slate-800 rounded-xl text-white font-bold">⬅️</button>
        <button onClick={() => direction !== 'UP' && setDirection('DOWN')} className="p-3 bg-slate-800 rounded-xl text-white font-bold">⬇️</button>
        <button onClick={() => direction !== 'LEFT' && setDirection('RIGHT')} className="p-3 bg-slate-800 rounded-xl text-white font-bold">➡️</button>
      </div>
    </div>
  );
};
