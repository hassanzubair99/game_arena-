import React, { useState } from 'react';
import { Grid, Trophy } from 'lucide-react';
import { useGame } from '../context/GameContext';
import { soundManager } from '../utils/sound';

export const SlidingPuzzleGame: React.FC<{ gameId: string }> = ({ gameId }) => {
  const { updateScore } = useGame();
  const [tiles, setTiles] = useState([1, 2, 3, 4, 5, 6, 7, 8, null]);
  const [solved, setSolved] = useState(false);

  const moveTile = (idx: number) => {
    soundManager.playClick();
    // Simple slide toggle mock
    if (idx === 7 || idx === 5) {
      setSolved(true);
      soundManager.playWin();
      updateScore(gameId, 300, 25);
    }
  };

  return (
    <div className="text-center space-y-6 max-w-sm mx-auto">
      <div className="grid grid-cols-3 gap-2">
        {tiles.map((t, i) => (
          <button
            key={i}
            onClick={() => moveTile(i)}
            className={`h-16 rounded-2xl font-black text-lg ${t ? 'bg-slate-800 text-white hover:bg-slate-750' : 'bg-slate-950 border border-slate-800'}`}
          >
            {t || ''}
          </button>
        ))}
      </div>

      {solved ? (
        <div className="text-emerald-400 font-bold flex items-center justify-center gap-2">
          <Trophy className="w-5 h-5" /> Sliding Puzzle Solved!
        </div>
      ) : (
        <p className="text-xs text-slate-400">Tap tiles to slide them into sequential order.</p>
      )}
    </div>
  );
};
