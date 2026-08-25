import React, { useState, useEffect } from 'react';
import { Target, Play, RotateCcw } from 'lucide-react';
import { useGame } from '../context/GameContext';
import { soundManager } from '../utils/sound';

export const WhackAMoleGame: React.FC<{ gameId: string }> = ({ gameId }) => {
  const { updateScore } = useGame();
  const [isPlaying, setIsPlaying] = useState(false);
  const [score, setScore] = useState(0);
  const [activeMole, setActiveMole] = useState<number | null>(null);
  const [timeLeft, setTimeLeft] = useState(20);

  const startGame = () => {
    soundManager.playClick();
    setIsPlaying(true);
    setScore(0);
    setTimeLeft(20);
  };

  useEffect(() => {
    if (!isPlaying) return;
    const moleTimer = setInterval(() => {
      setActiveMole(Math.floor(Math.random() * 9));
    }, 700);

    const clockTimer = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) {
          clearInterval(moleTimer);
          clearInterval(clockTimer);
          setIsPlaying(false);
          soundManager.playWin();
          updateScore(gameId, score * 10, 20);
          return 0;
        }
        return t - 1;
      });
    }, 1000);

    return () => {
      clearInterval(moleTimer);
      clearInterval(clockTimer);
    };
  }, [isPlaying, score, gameId, updateScore]);

  const whack = (idx: number) => {
    if (!isPlaying) return;
    if (idx === activeMole) {
      soundManager.playCoin();
      setScore(s => s + 10);
      setActiveMole(null);
    }
  };

  return (
    <div className="text-center space-y-4 max-w-md mx-auto">
      <div className="flex items-center justify-between bg-slate-800 px-4 py-2 rounded-xl text-xs font-bold text-white">
        <span>Score: <strong className="text-cyan-400">{score}</strong></span>
        <span>Time: <strong className="text-amber-400">{timeLeft}s</strong></span>
      </div>

      <div className="grid grid-cols-3 gap-3">
        {Array.from({ length: 9 }).map((_, idx) => (
          <button
            key={idx}
            onClick={() => whack(idx)}
            className={`h-24 rounded-2xl text-4xl flex items-center justify-center transition shadow-inner ${
              activeMole === idx ? 'bg-amber-500/20 border-2 border-amber-400 scale-105' : 'bg-slate-800 border border-slate-700'
            }`}
          >
            {activeMole === idx ? '🐹' : '🕳️'}
          </button>
        ))}
      </div>

      {!isPlaying && timeLeft === 20 && (
        <button onClick={startGame} className="w-full py-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-xl shadow">
          Start Whack-a-Mole
        </button>
      )}

      {timeLeft === 0 && (
        <button onClick={startGame} className="w-full py-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-xl shadow flex items-center justify-center gap-2">
          <RotateCcw className="w-4 h-4" /> Play Again
        </button>
      )}
    </div>
  );
};
