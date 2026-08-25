import React, { useState, useEffect, useRef } from 'react';
import { Zap, Play } from 'lucide-react';
import { useGame } from '../context/GameContext';
import { soundManager } from '../utils/sound';

export const ReactionGame: React.FC<{ gameId: string }> = ({ gameId }) => {
  const { updateScore } = useGame();
  const [gameState, setGameState] = useState<'idle' | 'waiting' | 'ready' | 'result' | 'early'>('idle');
  const [startTime, setStartTime] = useState<number>(0);
  const [reactionTime, setReactionTime] = useState<number | null>(null);
  const timerRef = useRef<number | null>(null);

  const startGame = () => {
    setGameState('waiting');
    setReactionTime(null);
    const delay = Math.floor(Math.random() * 2000) + 1500; // 1.5s - 3.5s randomized
    timerRef.current = window.setTimeout(() => {
      setGameState('ready');
      setStartTime(performance.now());
    }, delay);
  };

  const handleClick = () => {
    if (gameState === 'idle') {
      startGame();
    } else if (gameState === 'waiting') {
      if (timerRef.current) clearTimeout(timerRef.current);
      setGameState('early');
      soundManager.playLose();
    } else if (gameState === 'ready') {
      const elapsed = Math.round(performance.now() - startTime);
      setReactionTime(elapsed);
      setGameState('result');
      soundManager.playWin();
      // Score formula: lower ms = higher score
      const score = Math.max(10, Math.floor(1000 - elapsed));
      updateScore(gameId, score, 15);
    } else if (gameState === 'result' || gameState === 'early') {
      startGame();
    }
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  return (
    <div
      onClick={handleClick}
      className={`min-h-[400px] rounded-3xl p-12 flex flex-col items-center justify-center cursor-pointer transition select-none text-center ${
        gameState === 'idle' ? 'bg-slate-800 hover:bg-slate-750' :
        gameState === 'waiting' ? 'bg-rose-950/80 border-2 border-rose-500' :
        gameState === 'ready' ? 'bg-emerald-600 border-2 border-emerald-400' :
        gameState === 'early' ? 'bg-amber-950/80 border-2 border-amber-500' :
        'bg-slate-800'
      }`}
    >
      <Zap className={`w-16 h-16 mb-6 ${
        gameState === 'ready' ? 'text-white animate-bounce' : 'text-cyan-400'
      }`} />

      {gameState === 'idle' && (
        <>
          <h3 className="text-2xl font-black text-white mb-2">Reaction Time Test</h3>
          <p className="text-slate-400 text-sm max-w-sm mb-6">Click anywhere to start. Wait for the screen to turn green, then click instantly!</p>
          <button className="px-8 py-4 bg-cyan-500 text-slate-950 font-bold rounded-2xl flex items-center gap-2 shadow-lg shadow-cyan-500/20">
            <Play className="w-5 h-5 fill-slate-950" /> Start Test
          </button>
        </>
      )}

      {gameState === 'waiting' && (
        <div className="text-white text-2xl font-black tracking-wider">
          Wait for green... (Do not click yet!)
        </div>
      )}

      {gameState === 'ready' && (
        <div className="text-white text-4xl font-black tracking-wider animate-pulse">
          CLICK NOW!
        </div>
      )}

      {gameState === 'early' && (
        <div className="text-amber-300">
          <h3 className="text-2xl font-black mb-2">Too Early!</h3>
          <p className="text-sm text-slate-300">You clicked before the green signal. Click to try again.</p>
        </div>
      )}

      {gameState === 'result' && reactionTime !== null && (
        <div>
          <h3 className="text-4xl font-black text-cyan-400 mb-2">{reactionTime} ms</h3>
          <p className="text-sm text-slate-300 mb-6">Fantastic reflexes! Click anywhere to play another round.</p>
          <button className="px-6 py-3 bg-cyan-500 text-slate-950 font-bold rounded-xl shadow">Play Again</button>
        </div>
      )}
    </div>
  );
};
