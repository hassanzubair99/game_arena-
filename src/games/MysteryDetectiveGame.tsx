import React, { useState } from 'react';
import { Search, Trophy } from 'lucide-react';
import { useGame } from '../context/GameContext';
import { soundManager } from '../utils/sound';

export const MysteryDetectiveGame: React.FC<{ gameId: string }> = ({ gameId }) => {
  const { updateScore } = useGame();
  const [suspect, setSuspect] = useState<string | null>(null);
  const [solved, setSolved] = useState(false);

  const chooseSuspect = (name: string) => {
    soundManager.playClick();
    setSuspect(name);
    if (name === 'Butler') {
      setSolved(true);
      soundManager.playWin();
      updateScore(gameId, 250, 25);
    } else {
      soundManager.playLose();
      setSolved(false);
    }
  };

  return (
    <div className="text-center space-y-6 max-w-md mx-auto">
      <div className="bg-slate-950 p-6 rounded-3xl border border-slate-800 text-left">
        <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-2"><Search className="w-5 h-5 text-cyan-400" /> Case #404: The Missing Diamond</h3>
        <p className="text-xs text-slate-300 leading-relaxed">
          Clue 1: The study window was unlocked from the inside.<br />
          Clue 2: Muddy footprints matched the back garden path.<br />
          Clue 3: Only one person had access to the master key at midnight.
        </p>
      </div>

      <div className="grid grid-cols-3 gap-3">
        {['Chef', 'Butler', 'Gardener'].map((name) => (
          <button
            key={name}
            onClick={() => chooseSuspect(name)}
            className={`p-4 rounded-2xl font-bold text-white transition ${
              suspect === name ? (solved ? 'bg-emerald-600' : 'bg-rose-600') : 'bg-slate-800 hover:bg-slate-750'
            }`}
          >
            👤 {name}
          </button>
        ))}
      </div>

      {solved && (
        <div className="bg-emerald-500/20 border border-emerald-500/30 p-4 rounded-2xl text-emerald-300 text-sm font-bold flex items-center justify-center gap-2">
          <Trophy className="w-5 h-5" /> Case Solved! The Butler is guilty!
        </div>
      )}
    </div>
  );
};
