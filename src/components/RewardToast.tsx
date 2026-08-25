import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, Coins, Sparkles } from 'lucide-react';
import { useGame } from '../context/GameContext';

export const RewardToast: React.FC = () => {
  const { rewardToast } = useGame();

  return (
    <AnimatePresence>
      {rewardToast && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.9 }}
          className="fixed bottom-6 right-6 z-50 flex items-center gap-4 bg-white border-[3px] border-[#1a1a1a] px-5 py-4 shadow-[6px_6px_0_#ff477e] text-[#1a1a1a]"
        >
          <div className="w-10 h-10 bg-[#eefbff] border-2 border-[#1a1a1a] flex items-center justify-center text-xl shadow-[2px_2px_0_#1a1a1a]">
            ✨
          </div>
          <div>
            <div className="font-gaegu text-2xl text-[#1a1a1a] leading-none">{rewardToast.message}</div>
            <div className="flex items-center gap-3 mt-1 text-[11px] font-mono-retro font-bold">
              {rewardToast.coins !== undefined && (
                <span className="flex items-center gap-1 text-[#ffb703] bg-[#fffef2] px-2 py-0.5 border border-[#1a1a1a]">
                  <Coins className="w-3.5 h-3.5" /> +{rewardToast.coins} Coins
                </span>
              )}
              {rewardToast.xp !== undefined && (
                <span className="flex items-center gap-1 text-[#4d96ff] bg-[#fffef2] px-2 py-0.5 border border-[#1a1a1a]">
                  <Trophy className="w-3.5 h-3.5" /> +{rewardToast.xp} XP
                </span>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
