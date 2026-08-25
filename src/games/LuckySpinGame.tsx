import React from 'react';
import { Disc } from 'lucide-react';
import { useGame } from '../context/GameContext';

export const LuckySpinGame: React.FC = () => {
  const { setShowSpinModal } = useGame();
  return (
    <div className="text-center space-y-6 max-w-sm mx-auto">
      <Disc className="w-16 h-16 text-cyan-400 mx-auto animate-spin" style={{ animationDuration: '6s' }} />
      <h3 className="text-xl font-bold text-white">Lucky Spin Wheel</h3>
      <p className="text-xs text-slate-300">Open the daily spin wheel modal to claim your coins and XP!</p>
      <button onClick={() => setShowSpinModal(true)} className="w-full py-4 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-2xl shadow">
        Open Lucky Spin Modal
      </button>
    </div>
  );
};
