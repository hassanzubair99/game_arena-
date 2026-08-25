import React, { useState } from 'react';
import { Layers, Play, RotateCcw } from 'lucide-react';
import { useGame } from '../context/GameContext';
import { soundManager } from '../utils/sound';

export const BrickBreakerGame: React.FC<{ gameId: string }> = ({ gameId }) => {
  const { updateScore } = useGame();
  const [isPlaying, setIsPlaying] = useState(false);
  const [score, setScore] = useState(0);
  const [bricks, setBricks] = useState(Array.from({ length: 8 }, (_, i) => ({ id: i, destroyed: false })));
  const [isWon, setIsWon] = useState(false);

  const smash = (id: number) => {
    if (!isPlaying || isWon) return;
    soundManager.playCoin();
    setBricks(prev => prev.map(b => b.id === id ? { ...b, destroyed: true } : b));
    setScore(s => s + 25);

    setTimeout(() => {
      if (bricks.filter(b => !b.destroyed).length <= 1) {
        setIsWon(true);
        soundManager.playWin();
        updateScore(gameId, 300, 25);
      }
    }, 100);
  };

  const startGame = () => {
    soundManager.playClick();
    setIsPlaying(true);
    setScore(0);
    setBricks(Array.from({ length: 8 }, (_, i) => ({ id: i, destroyed: false })));
    setIsWon(false);
  };

  return (
    <div className="text-center space-y-6 max-w-md mx-auto">
      <div className="flex justify-between bg-slate-800 p-3 rounded-xl text-xs font-bold text-white">
        <span>Score: <strong className="text-cyan-400">{score}</strong></span>
        <span>{isWon ? 'Victory!' : 'Smash the bricks!'}</span>
      </div>

      <div className="grid grid-cols-4 gap-3">
        {bricks.map((b) => (
          <button
            key={b.id}
            onClick={() => smash(b.id)}
            disabled={b.destroyed}
            className={`h-16 rounded-2xl font-black transition shadow-lg ${
              b.destroyed ? 'bg-slate-900 opacity-20 cursor-default' : 'bg-gradient-to-tr from-cyan-500 to-indigo-600 text-white hover:scale-105'
            }`}
          >
            {b.destroyed ? '💥' : '🧱'}
          </button>
        ))}
      </div>

      {!isPlaying && (
        <button onClick={startGame} className="w-full py-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-xl shadow">
          Start Brick Breaker
        </button>
      )}

      {isWon && (
        <button onClick={startGame} className="w-full py-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-xl shadow flex items-center justify-center gap-2">
          <RotateCcw className="w-4 h-4" /> Play Again
        </button>
      )}
    </div>
  );
};
