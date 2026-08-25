import React, { useState } from 'react';
import { Hash, RotateCcw, Send, Sparkles } from 'lucide-react';
import { useGame } from '../context/GameContext';
import { soundManager } from '../utils/sound';

export const NumberGuessGame: React.FC<{ gameId: string }> = ({ gameId }) => {
  const { updateScore } = useGame();
  const [secretNumber, setSecretNumber] = useState(() => Math.floor(Math.random() * 100) + 1);
  const [guess, setGuess] = useState('');
  const [feedback, setFeedback] = useState('Guess a number between 1 and 100.');
  const [attempts, setAttempts] = useState(0);
  const [isWon, setIsWon] = useState(false);

  const handleGuess = (e: React.FormEvent) => {
    e.preventDefault();
    const num = parseInt(guess, 10);
    if (isNaN(num)) return;

    soundManager.playClick();
    const newAttempts = attempts + 1;
    setAttempts(newAttempts);

    if (num === secretNumber) {
      setIsWon(true);
      soundManager.playWin();
      setFeedback(`Correct! You found the number in ${newAttempts} attempts.`);
      const score = Math.max(50, 1000 - newAttempts * 50);
      updateScore(gameId, score, 20);
    } else if (num < secretNumber) {
      setFeedback('Too Low! Try a higher number.');
      soundManager.playLose();
    } else {
      setFeedback('Too High! Try a lower number.');
      soundManager.playLose();
    }
    setGuess('');
  };

  const resetGame = () => {
    soundManager.playClick();
    setSecretNumber(Math.floor(Math.random() * 100) + 1);
    setGuess('');
    setFeedback('Guess a number between 1 and 100.');
    setAttempts(0);
    setIsWon(false);
  };

  return (
    <div className="text-center space-y-6 max-w-md mx-auto">
      <div className="w-16 h-16 mx-auto rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
        <Hash className="w-8 h-8" />
      </div>

      <h3 className="text-2xl font-black text-white">Number Guessing Game</h3>
      <p className="text-sm text-slate-300 bg-slate-800 p-4 rounded-2xl border border-slate-700">{feedback}</p>

      <div className="text-xs font-semibold text-slate-400">Attempts: <span className="text-cyan-400 font-bold">{attempts}</span></div>

      {!isWon ? (
        <form onSubmit={handleGuess} className="flex gap-3">
          <input
            type="number"
            min="1"
            max="100"
            value={guess}
            onChange={(e) => setGuess(e.target.value)}
            placeholder="Enter guess (1-100)..."
            className="flex-1 bg-slate-800 border border-slate-700 rounded-2xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 text-sm font-bold"
          />
          <button
            type="submit"
            className="px-6 py-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-2xl transition shadow-lg shadow-cyan-500/20 flex items-center gap-2"
          >
            <Send className="w-4 h-4" /> Guess
          </button>
        </form>
      ) : (
        <button
          onClick={resetGame}
          className="w-full py-4 bg-gradient-to-r from-cyan-500 to-indigo-600 text-white font-bold rounded-2xl shadow-lg shadow-cyan-500/20 flex items-center justify-center gap-2"
        >
          <RotateCcw className="w-4 h-4" /> Play Again
        </button>
      )}

      {isWon && (
        <div className="flex items-center justify-center gap-2 text-amber-400 font-bold text-sm">
          <Sparkles className="w-5 h-5" /> Excellent intuition!
        </div>
      )}
    </div>
  );
};
