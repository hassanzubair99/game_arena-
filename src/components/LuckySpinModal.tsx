import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Disc, X, Sparkles, Coins, Trophy } from 'lucide-react';
import { useGame } from '../context/GameContext';

export const LuckySpinModal: React.FC = () => {
  const { showSpinModal, setShowSpinModal, profile, claimSpinReward } = useGame();
  const [spinning, setSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [spinResult, setSpinResult] = useState<{ coins: number; xp: number } | null>(null);

  if (!showSpinModal) return null;

  const today = new Date().toDateString();
  const alreadyClaimed = profile.spinAvailableDate === today;

  const prizes = [
    { coins: 50, xp: 100 },
    { coins: 100, xp: 200 },
    { coins: 200, xp: 400 },
    { coins: 25, xp: 50 },
    { coins: 150, xp: 300 },
    { coins: 500, xp: 1000 },
  ];

  const spinWheel = () => {
    if (spinning || alreadyClaimed) return;
    setSpinning(true);
    setSpinResult(null);

    const randomPrizeIndex = Math.floor(Math.random() * prizes.length);
    const degreesPerSlice = 360 / prizes.length;
    const targetRotation = rotation + 1800 + (randomPrizeIndex * degreesPerSlice) + (degreesPerSlice / 2);

    setRotation(targetRotation);

    setTimeout(() => {
      setSpinning(false);
      const prize = prizes[randomPrizeIndex];
      setSpinResult(prize);
      claimSpinReward(prize.coins, prize.xp);
    }, 3000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1a1a1a]/80 backdrop-blur-sm">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="relative w-full max-w-md bg-white border-[3px] border-[#1a1a1a] p-6 sm:p-8 text-center shadow-[10px_10px_0_#4d96ff]"
      >
        <button
          onClick={() => { setShowSpinModal(false); setSpinResult(null); }}
          className="absolute top-4 right-4 p-1.5 bg-white border-2 border-[#1a1a1a] shadow-[2px_2px_0_#1a1a1a] hover:bg-[#fffef2] transition"
        >
          <X className="w-5 h-5 text-[#1a1a1a]" />
        </button>

        <div className="w-16 h-16 mx-auto mb-3 bg-[#eefbff] border-2 border-[#1a1a1a] shadow-[3px_3px_0_#4d96ff] flex items-center justify-center text-3xl">
          🎡
        </div>

        <h2 className="font-gaegu text-4xl text-[#1a1a1a] leading-none mb-1">Lucky Wheel</h2>
        <p className="meta-label text-[11px] mb-6">
          {alreadyClaimed
            ? 'Already spun today! Return tomorrow for new rewards.'
            : 'Spin the retro wheel to win coins and XP bonuses!'}
        </p>

        {/* Wheel container */}
        <div className="relative w-48 h-48 mx-auto mb-6 flex items-center justify-center bg-[#fffef2] border-[3px] border-[#1a1a1a] rounded-full shadow-[4px_4px_0_#1a1a1a] overflow-hidden">
          <div className="absolute top-0 w-3 h-6 bg-[#ff477e] border-2 border-[#1a1a1a] z-10 -translate-y-1 rounded-sm shadow" />
          <motion.div
            animate={{ rotate: rotation }}
            transition={{ duration: 3, ease: [0.15, 0.85, 0.35, 1] }}
            className="w-full h-full rounded-full border-2 border-[#1a1a1a] relative flex items-center justify-center bg-[#eefbff]"
          >
            <div className="text-center font-mono-retro font-extrabold text-xs text-[#1a1a1a]">
              ★ RETRO ★<br />WHEEL
            </div>
          </motion.div>
        </div>

        {spinResult && (
          <div className="bg-[#f4ffef] border-2 border-[#2b7a0b] p-4 mb-6 shadow-[3px_3px_0_#2b7a0b]">
            <div className="font-gaegu text-2xl text-[#2b7a0b] leading-none flex items-center justify-center gap-1.5">
              <Sparkles className="w-4 h-4" /> Reward Won!
            </div>
            <div className="flex justify-center gap-4 text-xs font-mono-retro font-bold mt-2 text-[#1a1a1a]">
              <span>+{spinResult.coins} Coins</span>
              <span>+{spinResult.xp} XP</span>
            </div>
          </div>
        )}

        <button
          onClick={spinWheel}
          disabled={spinning || alreadyClaimed}
          className={`neo-btn w-full py-3 text-xs shadow-[4px_4px_0_#1a1a1a] ${
            alreadyClaimed
              ? '!bg-[#e5e5e5] !text-[#1a1a1a]/50 cursor-not-allowed !shadow-none'
              : spinning
              ? '!bg-[#4d96ff] cursor-wait'
              : 'neo-btn-secondary'
          }`}
        >
          {alreadyClaimed ? 'Already Spun Today' : spinning ? 'Spinning...' : 'Spin the Wheel!'}
        </button>
      </motion.div>
    </div>
  );
};
