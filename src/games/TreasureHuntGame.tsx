import React, { useState } from 'react';
import { Compass, Trophy } from 'lucide-react';
import { useGame } from '../context/GameContext';
import { soundManager } from '../utils/sound';

export const TreasureHuntGame: React.FC<{ gameId: string }> = ({ gameId }) => {
  const { updateScore } = useGame();
  const [found, setFound] = useState(false);

  const dig = () => {
    soundManager.playWin();
    setFound(true);
    updateScore(gameId, 250, 20);
  };

  return (
    <div className="text-center space-y-6 max-w-sm mx-auto">
      <div className="w-16 h-16 mx-auto rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
        <Compass className="w-8 h-8" />
      </div>

      <h3 className="text-xl font-bold text-white">Treasure Hunt</h3>
      <p className="text-xs text-slate-300">Radar indicates treasure is buried right under this spot!</p>

      {!found ? (
        <button onClick={dig} className="w-full py-4 bg-amber-600 hover:bg-amber-500 text-white font-bold rounded-2xl shadow-lg">
          ⛏️ Dig for Treasure
        </button>
      ) : (
        <div className="text-amber-400 font-bold flex items-center justify-center gap-2">
          <Trophy className="w-5 h-5" /> Chest Uncovered Successfully!
        </div>
      )}
    </div>
  );
};
