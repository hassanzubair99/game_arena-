import React, { useState } from 'react';
import { Crosshair, RotateCcw } from 'lucide-react';
import { useGame } from '../context/GameContext';
import { soundManager } from '../utils/sound';

export const AimTrainerGame: React.FC<{ gameId: string }> = ({ gameId }) => {
  const { updateScore } = useGame();
  const [targetsHit, setTargetsHit] = useState(0);
  const [targetPos, setTargetPos] = useState({ x: 50, y: 50 });
  const [isPlaying, setIsPlaying] = useState(false);

  const hitTarget = () => {
    soundManager.playCoin();
    setTargetsHit(t => {
      const next = t + 1;
      if (next >= 10) {
        setIsPlaying(false);
        soundManager.playWin();
        updateScore(gameId, 300, 25);
      }
      return next;
    });
    setTargetPos({ x: Math.floor(Math.random() * 80) + 10, y: Math.floor(Math.random() * 70) + 10 });
  };

  return (
    <div className="text-center space-y-4 max-w-md mx-auto">
      <div className="flex justify-between bg-slate-800 p-3 rounded-xl text-xs font-bold text-white">
        <span>Targets Hit: <strong className="text-cyan-400">{targetsHit}/10</strong></span>
      </div>

      <div className="relative w-full h-[300px] bg-slate-950 border-2 border-slate-700 rounded-2xl overflow-hidden">
        {isPlaying && (
          <button
            onClick={hitTarget}
            className="absolute w-12 h-12 rounded-full bg-cyan-400 border-2 border-white shadow-lg shadow-cyan-400/50 flex items-center justify-center text-xs font-black text-slate-950 transform -translate-x-1/2 -translate-y-1/2 hover:scale-110 transition"
            style={{ left: `${targetPos.x}%`, top: `${targetPos.y}%` }}
          >
            🎯
          </button>
        )}

        {!isPlaying && targetsHit === 0 && (
          <div className="absolute inset-0 bg-slate-950/80 flex flex-col items-center justify-center p-6">
            <Crosshair className="w-12 h-12 text-cyan-400 mb-2 animate-bounce" />
            <h3 className="text-xl font-bold text-white mb-4">Aim Trainer</h3>
            <button onClick={() => { setIsPlaying(true); setTargetsHit(0); }} className="px-6 py-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-xl shadow">
              Start Training
            </button>
          </div>
        )}

        {targetsHit >= 10 && (
          <div className="absolute inset-0 bg-slate-950/90 flex flex-col items-center justify-center p-6">
            <h3 className="text-2xl font-black text-emerald-400 mb-2">Aim Perfected!</h3>
            <button onClick={() => { setIsPlaying(true); setTargetsHit(0); }} className="px-6 py-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-xl shadow flex items-center gap-2">
              <RotateCcw className="w-4 h-4" /> Train Again
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
