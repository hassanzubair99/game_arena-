import React, { useState, useEffect, useCallback } from 'react';
import { Rocket, Play, RotateCcw } from 'lucide-react';
import { useGame } from '../context/GameContext';
import { soundManager } from '../utils/sound';

export const SpaceShooterGame: React.FC<{ gameId: string }> = ({ gameId }) => {
  const { updateScore } = useGame();
  const [isPlaying, setIsPlaying] = useState(false);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [playerX, setPlayerX] = useState(180);
  const [lasers, setLasers] = useState<{ x: number; y: number }[]>([]);
  const [enemies, setEnemies] = useState<{ id: number; x: number; y: number }[]>([]);
  const [isGameOver, setIsGameOver] = useState(false);

  const startGame = () => {
    soundManager.playClick();
    setIsPlaying(true);
    setScore(0);
    setLives(3);
    setLasers([]);
    setEnemies([]);
    setIsGameOver(false);
  };

  const shoot = useCallback(() => {
    if (!isPlaying || isGameOver) return;
    soundManager.playShoot();
    setLasers(prev => [...prev, { x: playerX + 22, y: 350 }]);
  }, [isPlaying, isGameOver, playerX]);

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (!isPlaying || isGameOver) return;
    if (e.code === 'ArrowLeft' || e.code === 'KeyA') {
      setPlayerX(prev => Math.max(10, prev - 25));
    } else if (e.code === 'ArrowRight' || e.code === 'KeyD') {
      setPlayerX(prev => Math.min(350, prev + 25));
    } else if (e.code === 'Space') {
      shoot();
      e.preventDefault();
    }
  }, [isPlaying, isGameOver, shoot]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  // Game loop
  useEffect(() => {
    if (!isPlaying || isGameOver) return;

    const gameLoop = setInterval(() => {
      // Move lasers up
      setLasers(prev => prev.map(l => ({ ...l, y: l.y - 12 })).filter(l => l.y > 0));

      // Spawn enemies randomly
      if (Math.random() < 0.08) {
        setEnemies(prev => [...prev, { id: Date.now() + Math.random(), x: Math.floor(Math.random() * 340), y: 0 }]);
      }

      // Move enemies down
      setEnemies(prev => {
        const nextEnemies = prev.map(en => ({ ...en, y: en.y + 4 }));
        // Check collision with bottom
        const bottomEnemies = nextEnemies.filter(en => en.y >= 380);
        if (bottomEnemies.length > 0) {
          setLives(l => {
            const nextL = l - bottomEnemies.length;
            if (nextL <= 0) {
              setIsGameOver(true);
              setIsPlaying(false);
              soundManager.playLose();
              updateScore(gameId, score, 30);
            }
            return Math.max(0, nextL);
          });
        }
        return nextEnemies.filter(en => en.y < 380);
      });
    }, 40);

    return () => clearInterval(gameLoop);
  }, [isPlaying, isGameOver, score, gameId, updateScore]);

  // Collision check lasers vs enemies
  useEffect(() => {
    if (!isPlaying || isGameOver) return;

    setEnemies(currentEnemies => {
      let hitOccurred = false;
      const remainingEnemies = currentEnemies.filter(en => {
        const hit = lasers.some(l => Math.abs(l.x - (en.x + 20)) < 20 && Math.abs(l.y - en.y) < 20);
        if (hit) {
          hitOccurred = true;
          setScore(s => s + 25);
        }
        return !hit;
      });

      if (hitOccurred) {
        soundManager.playCoin();
      }
      return remainingEnemies;
    });
  }, [lasers, isPlaying, isGameOver]);

  return (
    <div className="text-center space-y-4 max-w-md mx-auto">
      <div className="flex items-center justify-between bg-slate-800 px-4 py-2.5 rounded-2xl border border-slate-700 text-xs font-bold text-white">
        <span>Score: <strong className="text-cyan-400">{score}</strong></span>
        <span>Lives: <strong className="text-rose-400">{'❤️'.repeat(lives)}</strong></span>
      </div>

      <div className="relative w-full h-[400px] bg-slate-950 border-2 border-slate-700 rounded-2xl overflow-hidden shadow-inner">
        {/* Render Lasers */}
        {lasers.map((l, i) => (
          <div key={i} className="absolute w-1.5 h-4 bg-cyan-400 rounded-full shadow-md shadow-cyan-400" style={{ left: l.x, top: l.y }} />
        ))}

        {/* Render Enemies */}
        {enemies.map((en) => (
          <div key={en.id} className="absolute w-10 h-10 bg-rose-600/90 border border-rose-400 rounded-xl flex items-center justify-center text-xs shadow-md shadow-rose-500/50" style={{ left: en.x, top: en.y }}>
            👾
          </div>
        ))}

        {/* Render Spaceship */}
        <div className="absolute bottom-4 w-12 h-12 bg-cyan-500/20 border border-cyan-400 rounded-2xl flex items-center justify-center text-2xl shadow-lg shadow-cyan-500/50 transition-all duration-75" style={{ left: playerX }}>
          🚀
        </div>

        {!isPlaying && !isGameOver && (
          <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm flex flex-col items-center justify-center p-6 text-center">
            <Rocket className="w-12 h-12 text-cyan-400 mb-4 animate-bounce" />
            <h3 className="text-xl font-bold text-white mb-2">Space Shooter</h3>
            <p className="text-xs text-slate-400 mb-6">Use A/D or Arrow keys to move, Spacebar to shoot.</p>
            <button onClick={startGame} className="px-6 py-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-xl shadow-lg flex items-center gap-2">
              <Play className="w-4 h-4 fill-slate-950" /> Start Mission
            </button>
          </div>
        )}

        {isGameOver && (
          <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-sm flex flex-col items-center justify-center p-6 text-center">
            <h3 className="text-2xl font-black text-rose-400 mb-2">Mission Failed</h3>
            <p className="text-sm text-slate-300 mb-6">Final Score: <strong className="text-white">{score}</strong></p>
            <button onClick={startGame} className="px-6 py-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-xl shadow-lg flex items-center gap-2">
              <RotateCcw className="w-4 h-4" /> Try Again
            </button>
          </div>
        )}
      </div>

      {/* Mobile controls */}
      <div className="flex justify-between gap-3 sm:hidden pt-2">
        <button onClick={() => setPlayerX(p => Math.max(10, p - 35))} className="flex-1 py-3 bg-slate-800 rounded-xl text-white font-bold">⬅️ Move</button>
        <button onClick={shoot} className="flex-1 py-3 bg-cyan-600 rounded-xl text-white font-bold">💥 Shoot</button>
        <button onClick={() => setPlayerX(p => Math.min(350, p + 35))} className="flex-1 py-3 bg-slate-800 rounded-xl text-white font-bold">Move ➡️</button>
      </div>
    </div>
  );
};
