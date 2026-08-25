import React, { useState } from 'react';
import { Utensils, Play, RotateCcw } from 'lucide-react';
import { useGame } from '../context/GameContext';
import { soundManager } from '../utils/sound';

export const FoodCatcherGame: React.FC<{ gameId: string }> = ({ gameId }) => {
  const { updateScore } = useGame();
  const [score, setScore] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const catchItem = (points: number) => {
    soundManager.playCoin();
    const next = score + points;
    setScore(next);
    if (next >= 100) {
      setIsPlaying(false);
      soundManager.playWin();
      updateScore(gameId, 300, 25);
    }
  };

  return (
    <div className="text-center space-y-6 max-w-sm mx-auto">
      <div className="flex justify-between bg-slate-800 p-3 rounded-xl text-xs font-bold text-white">
        <span>Score: <strong className="text-cyan-400">{score}</strong></span>
        <span>Goal: 100 pts</span>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <button onClick={() => catchItem(20)} className="p-6 bg-slate-800 hover:bg-slate-750 rounded-2xl text-4xl shadow">
          🍕 Pizza (+20)
        </button>
        <button onClick={() => catchItem(10)} className="p-6 bg-slate-800 hover:bg-slate-750 rounded-2xl text-4xl shadow">
          🍔 Burger (+10)
        </button>
      </div>

      {!isPlaying ? (
        <button onClick={() => { setIsPlaying(true); setScore(0); }} className="w-full py-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-xl shadow">
          Start Catcher
        </button>
      ) : (
        <div className="text-cyan-400 font-semibold text-sm">Catch the falling food items!</div>
      )}
    </div>
  );
};
