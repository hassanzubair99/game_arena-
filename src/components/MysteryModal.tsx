import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Gift, Sparkles, X, Coins, Trophy } from 'lucide-react';
import { useGame } from '../context/GameContext';

export const MysteryModal: React.FC = () => {
  const { showMysteryModal, setShowMysteryModal, profile, claimMysteryBox } = useGame();
  const [openedResult, setOpenedResult] = useState<{ coins: number; xp: number } | null>(null);

  if (!showMysteryModal) return null;

  const handleOpen = () => {
    if (profile.mysteryBoxAvailable) {
      const res = claimMysteryBox();
      setOpenedResult(res);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1a1a1a]/80 backdrop-blur-sm">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="relative w-full max-w-md bg-white border-[3px] border-[#1a1a1a] p-6 sm:p-8 text-center shadow-[10px_10px_0_#ff477e]"
      >
        <button
          onClick={() => { setShowMysteryModal(false); setOpenedResult(null); }}
          className="absolute top-4 right-4 p-1.5 bg-white border-2 border-[#1a1a1a] shadow-[2px_2px_0_#1a1a1a] hover:bg-[#fffef2] transition"
        >
          <X className="w-5 h-5 text-[#1a1a1a]" />
        </button>

        <div className="w-20 h-20 mx-auto mb-4 bg-[#fff5f8] border-2 border-[#1a1a1a] shadow-[4px_4px_0_#ff477e] flex items-center justify-center text-4xl">
          🎁
        </div>

        <h2 className="font-gaegu text-4xl text-[#1a1a1a] leading-none mb-1">Daily Mystery Box</h2>
        <p className="meta-label text-[11px] mb-6">
          {profile.mysteryBoxAvailable
            ? 'Open your mystery crate to receive randomized coins & XP!'
            : 'Already claimed today! Check back tomorrow for the next box.'}
        </p>

        {openedResult ? (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-[#f4ffef] border-2 border-[#2b7a0b] p-5 mb-6 shadow-[3px_3px_0_#2b7a0b]"
          >
            <div className="font-gaegu text-2xl text-[#2b7a0b] leading-none flex items-center justify-center gap-1.5 mb-2">
              <Sparkles className="w-5 h-5" /> Loot Unlocked!
            </div>
            <div className="flex justify-center gap-6 text-sm font-mono-retro font-extrabold text-[#1a1a1a]">
              <span>+{openedResult.coins} Coins</span>
              <span>+{openedResult.xp} XP</span>
            </div>
          </motion.div>
        ) : profile.mysteryBoxAvailable ? (
          <button
            onClick={handleOpen}
            className="neo-btn neo-btn-accent w-full py-3.5 text-xs shadow-[4px_4px_0_#1a1a1a]"
          >
            Open Box Now!
          </button>
        ) : (
          <button
            disabled
            className="neo-btn w-full py-3.5 text-xs !bg-[#e5e5e5] !text-[#1a1a1a]/50 !shadow-none cursor-not-allowed"
          >
            Already Claimed Today
          </button>
        )}
      </motion.div>
    </div>
  );
};
