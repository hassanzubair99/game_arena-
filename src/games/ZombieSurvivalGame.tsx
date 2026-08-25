import React, { useState } from 'react';
import { Skull, Play, RotateCcw } from 'lucide-react';
import { useGame } from '../context/GameContext';
import { soundManager } from '../utils/sound';

export const ZombieSurvivalGame: React.FC<{ gameId: string }> = ({ gameId }) => {
  const { updateScore } = useGame();
  const [zombies, setZombies] = useState(5);
  const [score, setScore] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const shootZombie = (id: number) => {
    if (!isPlaying) return;
    soundManager.playCoin();
    setZombies(z => Math.max(0, z - 1));
    setScore(s => s + 20);
    if (zombies <= 1) {
      soundManager.playWin();
      setIsPlaying(false);
      updateScore(gameId, score + 100, 25);
    }
  };

  return (
    <div className="text-center space-y-6 max-w-md mx-auto">
      <div className="flex justify-between bg-slate-800 p-3 rounded-xl text-xs font-bold text-white">
        <span>Score: <strong className="text-cyan-400">{score}</strong></span>
        <span>Zombies Left: <strong className="text-rose-400">{zombies}</strong></span>
      </div>

      <div className="grid grid-cols-5 gap-3">
        {Array.from({ length: Math.max(0, zombies) }).map((_, i) => (
          <button
            key={i}
            onClick={() => shootZombie(i)}
            className="h-20 bg-slate-800 hover:bg-slate-750 rounded-2xl text-3xl flex items-center justify-center border border-slate-700 shadow"
          >
            🧟
          </button>
        ))}
      </div>

      {!isPlaying && zombies === 0 && (
        <button onClick={() => { setIsPlaying(true); setZombies(5); setScore(0); }} className="w-full py-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-xl shadow flex items-center justify-center gap-2">
          <RotateCcw className="w-4 h-4" /> Next Wave
        </button>
      )}

      {!isPlaying && zombies > 0 && (
        <button onClick={() => setIsPlaying(true)} className="w-full py-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-xl shadow flex items-center justify-center gap-2">
          <Play className="w-4 h-4 fill-slate-950" /> Defend Base
        </button>
      )}
    </div>
  );
};
