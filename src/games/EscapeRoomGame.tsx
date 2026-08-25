import React, { useState } from 'react';
import { Lock, Trophy } from 'lucide-react';
import { useGame } from '../context/GameContext';
import { soundManager } from '../utils/sound';

export const EscapeRoomGame: React.FC<{ gameId: string }> = ({ gameId }) => {
  const { updateScore } = useGame();
  const [code, setCode] = useState('');
  const [message, setMessage] = useState('Enter the 4-digit code (Hint: 2026)');
  const [isUnlocked, setIsUnlocked] = useState(false);

  const submitCode = (e: React.FormEvent) => {
    e.preventDefault();
    soundManager.playClick();
    if (code === '2026') {
      setIsUnlocked(true);
      soundManager.playWin();
      setMessage('Door Unlocked Successfully!');
      updateScore(gameId, 300, 30);
    } else {
      soundManager.playLose();
      setMessage('Incorrect Code! Try again.');
    }
  };

  return (
    <div className="text-center space-y-6 max-w-sm mx-auto">
      <div className="w-16 h-16 mx-auto rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
        <Lock className="w-8 h-8" />
      </div>

      <h3 className="text-xl font-bold text-white">Escape Room Cipher</h3>
      <p className="text-xs text-slate-300 bg-slate-800 p-3 rounded-xl">{message}</p>

      {!isUnlocked ? (
        <form onSubmit={submitCode} className="space-y-4">
          <input
            type="password"
            maxLength={4}
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="••••"
            className="w-full text-center tracking-widest bg-slate-800 border border-slate-700 rounded-2xl px-4 py-3 text-white text-xl font-black focus:outline-none focus:border-cyan-500"
          />
          <button type="submit" className="w-full py-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-xl shadow">
            Unlock Door
          </button>
        </form>
      ) : (
        <div className="text-emerald-400 font-bold flex items-center justify-center gap-2">
          <Trophy className="w-5 h-5" /> Escaped Successfully!
        </div>
      )}
    </div>
  );
};
