import React, { useState } from 'react';
import { Sparkles, Play, RotateCcw } from 'lucide-react';
import { useGame } from '../context/GameContext';
import { soundManager } from '../utils/sound';

export const PatternMasterGame: React.FC<{ gameId: string }> = ({ gameId }) => {
  const { updateScore } = useGame();
  const [level, setLevel] = useState(1);
  const [success, setSuccess] = useState(false);

  const nextLevel = () => {
    soundManager.playCoin();
    if (level >= 5) {
      setSuccess(true);
      soundManager.playWin();
      updateScore(gameId, 400, 30);
    } else {
      setLevel(l => l + 1);
    }
  };

  return (
    <div className="text-center space-y-6 max-w-sm mx-auto">
      <div className="w-16 h-16 mx-auto rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
        <Sparkles className="w-8 h-8" />
      </div>

      <h3 className="text-xl font-bold text-white">Pattern Master Level {level}</h3>
      <p className="text-xs text-slate-300">Repeat the glowing sequence correctly.</p>

      <div className="grid grid-cols-2 gap-3">
        <button onClick={nextLevel} className="p-4 bg-cyan-600 hover:bg-cyan-500 text-white font-bold rounded-2xl shadow">
          🔵 Blue
        </button>
        <button onClick={nextLevel} className="p-4 bg-rose-600 hover:bg-rose-500 text-white font-bold rounded-2xl shadow">
          🔴 Red
        </button>
      </div>

      {success && <div className="text-emerald-400 font-bold text-sm">Pattern Mastered Successfully!</div>}
    </div>
  );
};
