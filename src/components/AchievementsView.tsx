import React from 'react';
import { Award, CheckCircle, Lock, Coins, Trophy } from 'lucide-react';
import { useGame } from '../context/GameContext';
import { ACHIEVEMENTS_DATA } from '../data/achievementsData';

export const AchievementsView: React.FC = () => {
  const { profile } = useGame();

  const unlockedCount = profile.unlockedAchievements.length;
  const totalCount = ACHIEVEMENTS_DATA.length;
  const progressPercent = Math.round((unlockedCount / totalCount) * 100);

  return (
    <div className="space-y-8 pb-12 max-w-5xl mx-auto">
      {/* Header */}
      <div className="bg-white border-[3px] border-[#1a1a1a] p-6 sm:p-8 shadow-[6px_6px_0_#ff477e] flex flex-col sm:flex-row items-center justify-between gap-6">
        <div>
          <span className="meta-label text-[#ff477e] font-bold">Trophy Vault // Badges</span>
          <h1 className="font-gaegu text-4xl sm:text-5xl text-[#1a1a1a] leading-none mt-1">
            Badges & Trophies
          </h1>
          <p className="text-xs sm:text-sm text-[#1a1a1a]/70 mt-1 max-w-lg">
            Unlock achievements by setting high scores, playing multiple titles, and maintaining login streaks.
          </p>
        </div>
        <div className="bg-[#fff5f8] border-2 border-[#1a1a1a] p-4 text-center sm:text-right shadow-[3px_3px_0_#ff477e] min-w-[200px] shrink-0">
          <div className="font-gaegu text-4xl text-[#ff477e] leading-none">
            {unlockedCount} / {totalCount}
          </div>
          <div className="meta-label mt-1">Badges Unlocked ({progressPercent}%)</div>
          <div className="w-full bg-white border-2 border-[#1a1a1a] h-3 mt-2 overflow-hidden">
            <div 
              className="bg-[#ff477e] h-full transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Badges Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {ACHIEVEMENTS_DATA.map((ach) => {
          const isUnlocked = profile.unlockedAchievements.includes(ach.id);
          return (
            <div
              key={ach.id}
              className={`neo-card flex flex-col justify-between ${
                isUnlocked
                  ? '!bg-[#f4ffef] !border-[#2b7a0b] !shadow-[4px_4px_0_#2b7a0b]'
                  : '!bg-white opacity-80'
              }`}
            >
              <span 
                className={`neo-tag text-[9px] ${
                  isUnlocked ? '!bg-[#2b7a0b] !border-[#2b7a0b]' : '!bg-[#1a1a1a]'
                }`}
              >
                {isUnlocked ? 'UNLOCKED' : 'LOCKED'}
              </span>

              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className={`w-12 h-12 border-2 border-[#1a1a1a] shadow-[2px_2px_0_#1a1a1a] flex items-center justify-center text-2xl ${
                    isUnlocked ? 'bg-[#2b7a0b] text-white' : 'bg-[#e5e5e5] text-[#1a1a1a]/50'
                  }`}>
                    {isUnlocked ? '🏆' : '🔒'}
                  </div>
                  {isUnlocked ? (
                    <span className="flex items-center gap-1 text-[#2b7a0b] text-xs font-mono-retro font-bold">
                      <CheckCircle className="w-4 h-4" /> Earned
                    </span>
                  ) : (
                    <span className="text-[10px] font-mono-retro font-bold text-[#1a1a1a]/60 uppercase">In Progress</span>
                  )}
                </div>

                <h3 className="font-gaegu text-2xl text-[#1a1a1a] leading-none mb-1">
                  {ach.title}
                </h3>
                <p className="text-xs text-[#1a1a1a]/70 leading-relaxed">
                  {ach.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t-2 border-dashed border-[#1a1a1a]/30 flex items-center justify-between text-xs font-mono-retro font-bold">
                <span className="text-[#1a1a1a] flex items-center gap-1">
                  <Coins className="w-3.5 h-3.5 text-[#ffb703]" /> +{ach.rewardCoins}
                </span>
                <span className="text-[#4d96ff] flex items-center gap-1">
                  <Trophy className="w-3.5 h-3.5" /> +{ach.rewardXp} XP
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
