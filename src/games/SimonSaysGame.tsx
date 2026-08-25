import React, { useState } from 'react';
import { Music, Trophy } from 'lucide-react';
import { useGame } from '../context/GameContext';
import { soundManager } from '../utils/sound';

export const SimonSaysGame: React.FC<{ gameId: string }> = ({ gameId }) => {
  const { updateScore } = useGame();
  const [round, setRound] = useState(1);
  const [success, setSuccess] = useState(false);

  const repeatStep = () => {
    soundManager.playCoin();
    const next = round + 1;
    if (next >= 5) {
      setSuccess(true);
      soundManager.playWin();
      updateScore(gameId, 350, 30);
    } else {
      setRound(next);
    }
  };

  return (
    <div className="text-center space-y-6 max-w-sm mx-auto">
      <div className="w-16 h-16 mx-auto rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
        <Music className="w-8 h-8" />
      </div>

      <h3 className="text-xl font-bold text-white">Simon Says (Round {round}/5)</h3>
      <p className="text-xs text-slate-300">Repeat the flashing light sequence correctly.</p>

      {!success ? (
        <button onClick={repeatStep} className="w-full py-4 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-2xl shadow">
          🎵 Repeat Sequence
        </button>
      ) : (
        <div className="text-emerald-400 font-bold flex items-center justify-center gap-2">
          <Trophy className="w-5 h-5" /> Simon Says Mastered!
        </div>
      )}
    </div>
  );
};
