import React, { useState } from 'react';
import { Swords, Play, RotateCcw } from 'lucide-react';
import { useGame } from '../context/GameContext';
import { soundManager } from '../utils/sound';

export const ArenaBattleGame: React.FC<{ gameId: string }> = ({ gameId }) => {
  const { updateScore } = useGame();
  const [wave, setWave] = useState(1);
  const [isPlaying, setIsPlaying] = useState(false);

  const fight = () => {
    soundManager.playCoin();
    if (wave >= 5) {
      soundManager.playWin();
      setIsPlaying(false);
      updateScore(gameId, 500, 30);
    } else {
      setWave(w => w + 1);
    }
  };

  return (
    <div className="text-center space-y-6 max-w-sm mx-auto">
      <div className="w-16 h-16 mx-auto rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
        <Swords className="w-8 h-8" />
      </div>

      <h3 className="text-xl font-bold text-white">Arena Battle Wave {wave}/5</h3>
      <p className="text-xs text-slate-300">Tap attack to defeat enemies and conquer the arena waves!</p>

      {isPlaying ? (
        <button onClick={fight} className="w-full py-4 bg-gradient-to-r from-rose-600 to-amber-600 text-white font-bold rounded-2xl shadow-lg">
          ⚔️ Attack Wave!
        </button>
      ) : (
        <button onClick={() => { setIsPlaying(true); setWave(1); }} className="w-full py-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-xl shadow">
          Enter Arena
        </button>
      )}
    </div>
  );
};
