import React, { useState } from 'react';
import { Flag, Play, RotateCcw } from 'lucide-react';
import { useGame } from '../context/GameContext';
import { soundManager } from '../utils/sound';

export const MiniRacingGame: React.FC<{ gameId: string }> = ({ gameId }) => {
  const { updateScore } = useGame();
  const [laps, setLaps] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const driveLap = () => {
    soundManager.playCoin();
    const next = laps + 1;
    setLaps(next);
    if (next >= 5) {
      setIsPlaying(false);
      soundManager.playWin();
      updateScore(gameId, 350, 25);
    }
  };

  return (
    <div className="text-center space-y-6 max-w-sm mx-auto">
      <div className="w-16 h-16 mx-auto rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
        <Flag className="w-8 h-8" />
      </div>

      <h3 className="text-xl font-bold text-white">Mini Racing (Lap {laps}/5)</h3>
      <p className="text-xs text-slate-300">Tap accelerate to speed through laps!</p>

      {isPlaying ? (
        <button onClick={driveLap} className="w-full py-4 bg-gradient-to-r from-cyan-500 to-indigo-600 text-white font-bold rounded-2xl shadow-lg">
          🏎️ Accelerate!
        </button>
      ) : (
        <button onClick={() => { setIsPlaying(true); setLaps(0); }} className="w-full py-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-xl shadow">
          Start Race
        </button>
      )}
    </div>
  );
};
