import React, { useState } from 'react';
import { Wand2, Trophy } from 'lucide-react';
import { useGame } from '../context/GameContext';
import { soundManager } from '../utils/sound';

export const MagicSpellGame: React.FC<{ gameId: string }> = ({ gameId }) => {
  const { updateScore } = useGame();
  const [castCount, setCastCount] = useState(0);

  const cast = () => {
    soundManager.playCoin();
    const next = castCount + 1;
    setCastCount(next);
    if (next >= 4) {
      soundManager.playWin();
      updateScore(gameId, 300, 25);
    }
  };

  return (
    <div className="text-center space-y-6 max-w-sm mx-auto">
      <div className="w-16 h-16 mx-auto rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
        <Wand2 className="w-8 h-8" />
      </div>

      <h3 className="text-xl font-bold text-white">Magic Spell Duel</h3>
      <p className="text-xs text-slate-300">Cast 4 successful incantations to win the duel.</p>

      {castCount < 4 ? (
        <button onClick={cast} className="w-full py-4 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold rounded-2xl shadow-lg">
          ✨ Cast Arcane Spell ({castCount}/4)
        </button>
      ) : (
        <div className="text-emerald-400 font-bold flex items-center justify-center gap-2">
          <Trophy className="w-5 h-5" /> Spell Duel Won!
        </div>
      )}
    </div>
  );
};
