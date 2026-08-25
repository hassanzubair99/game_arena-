import React, { useState } from 'react';
import { FileText, RotateCcw, Send, Sparkles } from 'lucide-react';
import { useGame } from '../context/GameContext';
import { soundManager } from '../utils/sound';

const WORDS = ['GAMER', 'ARCADE', 'PUZZLE', 'MATRIX', 'CYBER', 'PIXEL', 'ROBOT', 'SYSTEM', 'VECTOR', 'ACTION'];

export const WordScrambleGame: React.FC<{ gameId: string }> = ({ gameId }) => {
  const { updateScore } = useGame();
  const [wordObj, setWordObj] = useState(() => getRandomWord());
  const [input, setInput] = useState('');
  const [message, setMessage] = useState('Unscramble the letters to form a valid word!');
  const [streak, setStreak] = useState(0);

  function getRandomWord() {
    const word = WORDS[Math.floor(Math.random() * WORDS.length)];
    const scrambled = word.split('').sort(() => Math.random() - 0.5).join('');
    return { original: word, scrambled };
  }

  const handleGuess = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.toUpperCase().trim() === wordObj.original) {
      soundManager.playWin();
      setMessage('Correct! Awesome word puzzle solved.');
      setStreak(s => s + 1);
      updateScore(gameId, 150, 15);
      setTimeout(() => {
        setWordObj(getRandomWord());
        setInput('');
        setMessage('Unscramble the next word!');
      }, 1200);
    } else {
      soundManager.playLose();
      setMessage('Incorrect! Try again.');
    }
  };

  return (
    <div className="text-center space-y-6 max-w-md mx-auto">
      <div className="flex items-center justify-between bg-slate-800 p-4 rounded-2xl border border-slate-700 text-xs font-bold text-white">
        <span>Streak: <strong className="text-cyan-400">{streak}</strong></span>
      </div>

      <div className="bg-slate-950 p-8 rounded-3xl border border-slate-800">
        <div className="text-4xl font-black tracking-widest text-cyan-400 mb-3">{wordObj.scrambled}</div>
        <p className="text-xs text-slate-400">{message}</p>
      </div>

      <form onSubmit={handleGuess} className="flex gap-3">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your answer..."
          className="flex-1 bg-slate-800 border border-slate-700 rounded-2xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 text-sm font-bold uppercase"
        />
        <button type="submit" className="px-6 py-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-2xl transition shadow flex items-center gap-2">
          <Send className="w-4 h-4" /> Submit
        </button>
      </form>
    </div>
  );
};
