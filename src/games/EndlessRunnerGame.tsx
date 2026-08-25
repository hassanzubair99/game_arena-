import React, { useState, useEffect, useCallback } from 'react';
import { Footprints, Play, RotateCcw } from 'lucide-react';
import { useGame } from '../context/GameContext';
import { soundManager } from '../utils/sound';

export const EndlessRunnerGame: React.FC<{ gameId: string }> = ({ gameId }) => {
  const { updateScore } = useGame();
  const [isPlaying, setIsPlaying] = useState(false);
  const [isJumping, setIsJumping] = useState(false);
  const [score, setScore] = useState(0);
  const [obstacleX, setObstacleX] = useState(400);
  const [isGameOver, setIsGameOver] = useState(false);

  const jump = useCallback(() => {
    if (!isPlaying || isJumping || isGameOver) return;
    soundManager.playJump();
    setIsJumping(true);
    setTimeout(() => setIsJumping(false), 550);
  }, [isPlaying, isJumping, isGameOver]);

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.code === 'Space' || e.code === 'ArrowUp') {
      jump();
      e.preventDefault();
    }
  }, [jump]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  useEffect(() => {
    if (!isPlaying || isGameOver) return;

    const timer = setInterval(() => {
      setScore(s => s + 1);
      setObstacleX(prev => {
        if (prev <= -30) {
          return 400 + Math.floor(Math.random() * 100);
        }
        return prev - 8;
      });

      // Collision check
      if (obstacleX > 40 && obstacleX < 80 && !isJumping) {
        setIsGameOver(true);
        setIsPlaying(false);
        soundManager.playLose();
        updateScore(gameId, score, 20);
      }
    }, 30);

    return () => clearInterval(timer);
  }, [isPlaying, isGameOver, obstacleX, isJumping, score, gameId, updateScore]);

  return (
    <div className="text-center space-y-4 max-w-md mx-auto">
      <div className="flex items-center justify-between bg-slate-800 px-4 py-2.5 rounded-2xl border border-slate-700 text-xs font-bold text-white">
        <span>Distance: <strong className="text-cyan-400">{score}m</strong></span>
      </div>

      <div onClick={jump} className="relative w-full h-[250px] bg-slate-950 border-2 border-slate-700 rounded-2xl overflow-hidden shadow-inner cursor-pointer flex items-end">
        {/* Ground */}
        <div className="absolute bottom-0 w-full h-8 bg-slate-800 border-t border-slate-700" />

        {/* Runner */}
        <div className={`absolute bottom-8 left-14 text-4xl transition-all duration-150 ${isJumping ? 'bottom-28' : 'bottom-8'}`}>
          🏃
        </div>

        {/* Obstacle */}
        <div className="absolute bottom-8 text-3xl" style={{ left: obstacleX }}>
          🌵
        </div>

        {!isPlaying && !isGameOver && (
          <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm flex flex-col items-center justify-center p-6 text-center">
            <Footprints className="w-12 h-12 text-cyan-400 mb-4 animate-bounce" />
            <h3 className="text-xl font-bold text-white mb-2">Endless Runner</h3>
            <p className="text-xs text-slate-400 mb-6">Press Spacebar or tap screen to jump over cacti.</p>
            <button onClick={() => { setIsPlaying(true); setScore(0); setIsGameOver(false); setObstacleX(400); }} className="px-6 py-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-xl shadow flex items-center gap-2">
              <Play className="w-4 h-4 fill-slate-950" /> Start Running
            </button>
          </div>
        )}

        {isGameOver && (
          <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-sm flex flex-col items-center justify-center p-6 text-center">
            <h3 className="text-2xl font-black text-rose-400 mb-2">Game Over</h3>
            <p className="text-sm text-slate-300 mb-6">Distance Covered: <strong className="text-white">{score}m</strong></p>
            <button onClick={() => { setIsPlaying(true); setScore(0); setIsGameOver(false); setObstacleX(400); }} className="px-6 py-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-xl shadow flex items-center gap-2">
              <RotateCcw className="w-4 h-4" /> Run Again
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
