import React, { useState, useEffect } from 'react';
import { Palette, RotateCcw } from 'lucide-react';
import { useGame } from '../context/GameContext';
import { soundManager } from '../utils/sound';

const COLORS = [
  { name: 'RED', color: 'text-red-500' },
  { name: 'BLUE', color: 'text-blue-500' },
  { name: 'GREEN', color: 'text-green-500' },
  { name: 'YELLOW', color: 'text-yellow-400' },
  { name: 'PURPLE', color: 'text-purple-500' }
];

export const ColorMatchGame: React.FC<{ gameId: string }> = ({ gameId }) => {
  const { updateScore } = useGame();
  const [currentWord, setCurrentWord] = useState(COLORS[0]);
  const [currentColor, setCurrentColor] = useState(COLORS[1]);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(15);
  const [isPlaying, setIsPlaying] = useState(false);

  const nextRound = () => {
    setCurrentWord(COLORS[Math.floor(Math.random() * COLORS.length)]);
    setCurrentColor(COLORS[Math.floor(Math.random() * COLORS.length)]);
  };

  const startGame = () => {
    soundManager.playClick();
    setIsPlaying(true);
    setScore(0);
    setTimeLeft(15);
    nextRound();
  };

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) {
          clearInterval(timer);
          setIsPlaying(false);
          soundManager.playWin();
          updateScore(gameId, score * 15, 20);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [isPlaying, score, gameId, updateScore]);

  const handleAnswer = (isColorMatch: boolean) => {
    if (!isPlaying) return;
    const isMatch = currentWord.name === currentColor.name;
    if (isColorMatch === isMatch) {
      soundManager.playCoin();
      setScore(s => s + 10);
    } else {
      soundManager.playLose();
      setScore(s => Math.max(0, s - 5));
    }
    nextRound();
  };

  return (
    <div className="text-center space-y-6 max-w-md mx-auto">
      <div className="flex justify-between bg-slate-800 p-4 rounded-xl text-xs font-bold text-white">
        <span>Score: <strong className="text-cyan-400">{score}</strong></span>
        <span>Time: <strong className="text-amber-400">{timeLeft}s</strong></span>
      </div>

      <div className="bg-slate-950 p-10 rounded-3xl border border-slate-800">
        {isPlaying ? (
          <div className={`text-5xl font-black ${currentColor.color}`}>{currentWord.name}</div>
        ) : (
          <Palette className="w-12 h-12 text-cyan-400 mx-auto mb-2" />
        )}
      </div>

      {isPlaying ? (
        <div className="grid grid-cols-2 gap-4">
          <button onClick={() => handleAnswer(true)} className="py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-2xl shadow">
            Match (Yes)
          </button>
          <button onClick={() => handleAnswer(false)} className="py-4 bg-rose-600 hover:bg-rose-500 text-white font-bold rounded-2xl shadow">
            Mismatch (No)
          </button>
        </div>
      ) : (
        <button onClick={startGame} className="w-full py-4 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-2xl shadow">
          Start Color Challenge
        </button>
      )}
    </div>
  );
};
