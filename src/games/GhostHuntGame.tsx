import React, { useState } from 'react';
import { Ghost, Play, RotateCcw } from 'lucide-react';
import { useGame } from '../context/GameContext';
import { soundManager } from '../utils/sound';

export const GhostHuntGame: React.FC<{ gameId: string }> = ({ gameId }) => {
  const { updateScore } = useGame();
  const [ghostPos, setGhostPos] = useState<number | null>(2);
  const [score, setScore] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const catchGhost = (idx: number) => {
    if (!isPlaying) return;
    if (idx === ghostPos) {
      soundManager.playCoin();
      setScore(s => s + 50);
      setGhostPos(Math.floor(Math.random() * 6));
      if (score >= 200) {
        setIsPlaying(false);
        soundManager.playWin();
        updateScore(gameId, 300, 25);
      }
    }
  };

  return (
    <div className="text-center space-y-6 max-w-md mx-auto">
      <div className="flex justify-between bg-slate-800 p-3 rounded-xl text-xs font-bold text-white">
        <span>Score: <strong className="text-cyan-400">{score}</strong></span>
        <span>Goal: 250 pts</span>
      </div>

      <div className="grid grid-cols-3 gap-3">
        {Array.from({ length: 6 }).map((_, idx) => (
          <button
            key={idx}
            onClick={() => catchGhost(idx)}
            className={`h-24 rounded-2xl text-3xl flex items-center justify-center transition ${
              ghostPos === idx ? 'bg-purple-600/20 border-2 border-purple-400' : 'bg-slate-800 border border-slate-700'
            }`}
          >
            {ghostPos === idx ? '👻' : '🚪'}
          </button>
        ))}
      </div>

      {!isPlaying && (
        <button onClick={() => { setIsPlaying(true); setScore(0); setGhostPos(2); }} className="w-full py-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-xl shadow">
          Start Ghost Hunt
        </button>
      )}
    </div>
  );
};
