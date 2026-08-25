import React, { useState, useEffect } from 'react';
import { Car, Play, RotateCcw } from 'lucide-react';
import { useGame } from '../context/GameContext';
import { soundManager } from '../utils/sound';

export const TrafficEscapeGame: React.FC<{ gameId: string }> = ({ gameId }) => {
  const { updateScore } = useGame();
  const [isPlaying, setIsPlaying] = useState(false);
  const [lane, setLane] = useState(1); // 0: left, 1: center, 2: right
  const [score, setScore] = useState(0);
  const [obstacle, setObstacle] = useState({ lane: 1, y: 0 });
  const [gameOver, setGameOver] = useState(false);

  const startGame = () => {
    soundManager.playClick();
    setIsPlaying(true);
    setScore(0);
    setLane(1);
    setObstacle({ lane: 0, y: -50 });
    setGameOver(false);
  };

  useEffect(() => {
    if (!isPlaying || gameOver) return;
    const timer = setInterval(() => {
      setScore(s => s + 1);
      setObstacle(prev => {
        if (prev.y >= 320) {
          return { lane: Math.floor(Math.random() * 3), y: -50 };
        }
        return { ...prev, y: prev.y + 10 };
      });

      // Collision check
      if (obstacle.y >= 240 && obstacle.y <= 300 && obstacle.lane === lane) {
        setGameOver(true);
        setIsPlaying(false);
        soundManager.playLose();
        updateScore(gameId, score, 20);
      }
    }, 40);
    return () => clearInterval(timer);
  }, [isPlaying, gameOver, obstacle, lane, score, gameId, updateScore]);

  return (
    <div className="text-center space-y-4 max-w-sm mx-auto">
      <div className="flex justify-between bg-slate-800 p-3 rounded-xl text-xs font-bold text-white">
        <span>Distance: <strong className="text-cyan-400">{score}m</strong></span>
      </div>

      <div className="relative w-full h-[350px] bg-slate-950 border-2 border-slate-700 rounded-2xl overflow-hidden flex justify-around">
        <div className="w-1/3 border-r border-slate-800 h-full relative">
          {obstacle.lane === 0 && <div className="absolute text-3xl transition-all" style={{ top: obstacle.y, left: '35%' }}>🚗</div>}
        </div>
        <div className="w-1/3 border-r border-slate-800 h-full relative">
          {obstacle.lane === 1 && <div className="absolute text-3xl transition-all" style={{ top: obstacle.y, left: '35%' }}>🚙</div>}
        </div>
        <div className="w-1/3 h-full relative">
          {obstacle.lane === 2 && <div className="absolute text-3xl transition-all" style={{ top: obstacle.y, left: '35%' }}>🚕</div>}
        </div>

        {/* Player car */}
        <div className="absolute bottom-4 text-4xl transition-all duration-100" style={{ left: lane === 0 ? '16%' : lane === 1 ? '49%' : '82%' }}>
          🏎️
        </div>

        {!isPlaying && !gameOver && (
          <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm flex flex-col items-center justify-center p-6 text-center">
            <Car className="w-12 h-12 text-cyan-400 mb-4 animate-bounce" />
            <h3 className="text-xl font-bold text-white mb-2">Traffic Escape</h3>
            <button onClick={startGame} className="px-6 py-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-xl shadow">
              Start Driving
            </button>
          </div>
        )}

        {gameOver && (
          <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-sm flex flex-col items-center justify-center p-6 text-center">
            <h3 className="text-2xl font-black text-rose-400 mb-2">Crash! Game Over</h3>
            <button onClick={startGame} className="px-6 py-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-xl shadow flex items-center gap-2">
              <RotateCcw className="w-4 h-4" /> Try Again
            </button>
          </div>
        )}
      </div>

      <div className="flex gap-3">
        <button onClick={() => setLane(l => Math.max(0, l - 1))} className="flex-1 py-3 bg-slate-800 rounded-xl text-white font-bold">⬅️ Left</button>
        <button onClick={() => setLane(l => Math.min(2, l + 1))} className="flex-1 py-3 bg-slate-800 rounded-xl text-white font-bold">Right ➡️</button>
      </div>
    </div>
  );
};
