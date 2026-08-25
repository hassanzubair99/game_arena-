import React, { useState } from 'react';
import { Flame, Trophy, RotateCcw } from 'lucide-react';
import { useGame } from '../context/GameContext';
import { soundManager } from '../utils/sound';

export const DinoJumpGame: React.FC<{ gameId: string }> = ({ gameId }) => {
  const { updateScore } = useGame();
  const [score, setScore] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const jump = () => {
    soundManager.playJump();
    const next = score + 25;
    setScore(next);
    if (next >= 150) {
      setIsPlaying(false);
      soundManager.playWin();
      updateScore(gameId, 300, 25);
    }
  };

  return (
    <div className="text-center space-y-6 max-w-sm mx-auto">
      <div className="flex justify-between bg-slate-800 p-3 rounded-xl text-xs font-bold text-white">
        <span>Score: <strong className="text-cyan-400">{score}m</strong></span>
        <span>Goal: 150m</span>
      </div>

      <div className="relative w-full h-[200px] bg-slate-950 border-2 border-slate-700 rounded-2xl flex items-center justify-center">
        <div className="text-5xl">🦖</div>
      </div>

      {isPlaying ? (
        <button onClick={jump} className="w-full py-4 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-2xl shadow">
          🌵 Jump!
        </button>
      ) : (
        <button onClick={() => { setIsPlaying(true); setScore(0); }} className="w-full py-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-xl shadow">
          Start Dino Jump
        </button>
      )}
    </div>
  );
};
