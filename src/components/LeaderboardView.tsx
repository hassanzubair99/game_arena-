import React from 'react';
import { Trophy, Award, Flame, Crown, Sparkles } from 'lucide-react';
import { useGame } from '../context/GameContext';
import { LeaderboardEntry } from '../types';
import { INITIAL_LEADERBOARD } from '../data/leaderboardData';

export const LeaderboardView: React.FC = () => {
  const { profile, stats } = useGame();

  const userEntry: LeaderboardEntry = {
    rank: 0,
    username: profile.username,
    avatar: profile.avatar,
    xp: profile.xp + (stats.totalScore || 0),
    level: profile.level,
    badge: 'Challenger',
    isUser: true,
  };

  const sortedLeaderboard: LeaderboardEntry[] = [...INITIAL_LEADERBOARD, userEntry]
    .sort((a, b) => b.xp - a.xp)
    .map((entry, index) => ({
      ...entry,
      rank: index + 1,
    }));

  return (
    <div className="space-y-8 pb-12 max-w-5xl mx-auto">
      {/* Header Banner */}
      <div className="bg-white border-[3px] border-[#1a1a1a] p-6 sm:p-8 shadow-[6px_6px_0_#2b7a0b] flex flex-col sm:flex-row items-center justify-between gap-6">
        <div>
          <span className="meta-label text-[#2b7a0b] font-bold">Hall of Fame // Global Scores</span>
          <h1 className="font-gaegu text-4xl sm:text-5xl text-[#1a1a1a] leading-none mt-1">
            Global Leaderboard
          </h1>
          <p className="text-xs sm:text-sm text-[#1a1a1a]/70 mt-1 max-w-lg">
            Play games to earn XP and coins. Climb the ranks to achieve Grand Master status!
          </p>
        </div>
        <div className="bg-[#f4ffef] border-2 border-[#2b7a0b] p-4 text-center sm:text-right shadow-[3px_3px_0_#1a1a1a] shrink-0">
          <span className="meta-label text-[#2b7a0b]">Your Global Rank</span>
          <div className="font-gaegu text-4xl text-[#1a1a1a] leading-none mt-0.5">
            #{sortedLeaderboard.find(e => e.isUser)?.rank || 4}
          </div>
          <div className="text-[11px] font-mono-retro font-bold text-[#1a1a1a]/80 mt-1">
            {(profile.xp + (stats.totalScore || 0)).toLocaleString()} Total XP
          </div>
        </div>
      </div>

      {/* Top 3 Podium Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4">
        {sortedLeaderboard.slice(0, 3).map((entry, idx) => {
          const podiumColors = [
            { bg: '#fffbe6', border: '#ffb703', shadow: '#ffb703', label: '1ST PLACE', icon: '👑' },
            { bg: '#f8f9fa', border: '#1a1a1a', shadow: '#4d96ff', label: '2ND PLACE', icon: '🥈' },
            { bg: '#fff5f0', border: '#e07a5f', shadow: '#e07a5f', label: '3RD PLACE', icon: '🥉' },
          ];
          const style = podiumColors[idx];

          return (
            <div
              key={entry.username}
              className="neo-card flex flex-col items-center text-center p-6"
              style={{ 
                backgroundColor: style.bg,
                borderColor: style.border,
                boxShadow: `6px 6px 0 ${style.shadow}`
              }}
            >
              <span className="neo-tag text-[10px]" style={{ background: style.border, color: '#ffffff' }}>
                {style.label}
              </span>

              <div className="text-5xl my-2">{entry.avatar}</div>
              <h3 className="font-gaegu text-3xl text-[#1a1a1a] leading-none mt-1">
                {entry.username}
              </h3>
              <span className="text-[10px] font-mono-retro font-bold uppercase bg-white border border-[#1a1a1a] px-2 py-0.5 mt-1">
                {entry.badge}
              </span>

              <div className="mt-4 pt-3 border-t-2 border-dashed border-[#1a1a1a]/30 w-full flex justify-between items-center text-xs font-mono-retro font-bold">
                <span>LVL {entry.level}</span>
                <span className="text-[#ff477e]">{entry.xp.toLocaleString()} XP</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Full Leaderboard Table */}
      <div className="bg-white border-[3px] border-[#1a1a1a] p-6 shadow-[6px_6px_0_#1a1a1a]">
        <h3 className="font-gaegu text-3xl text-[#1a1a1a] mb-4">Complete Rankings</h3>
        
        <table className="neo-table">
          <thead>
            <tr className="border-b-2 border-[#1a1a1a] text-left text-[11px] font-mono-retro font-extrabold uppercase text-[#1a1a1a]/70">
              <th className="py-2 px-2">Rank</th>
              <th className="py-2 px-2">Player</th>
              <th className="py-2 px-2 hidden sm:table-cell">Tier Badge</th>
              <th className="py-2 px-2 hidden sm:table-cell">Level</th>
              <th className="py-2 px-2 text-right">Total XP</th>
            </tr>
          </thead>
          <tbody>
            {sortedLeaderboard.map((entry) => {
              const isUser = entry.isUser;
              return (
                <tr
                  key={entry.rank}
                  className={`transition-colors ${
                    isUser
                      ? 'bg-[#ff477e]/15 font-extrabold text-[#ff477e] border-l-4 border-l-[#ff477e]'
                      : 'hover:bg-[#fffef2]'
                  }`}
                >
                  <td className="py-3 px-2 font-mono-retro font-bold">
                    #{String(entry.rank).padStart(2, '0')}
                  </td>
                  <td className="py-3 px-2">
                    <div className="flex items-center gap-2">
                      <span className="text-xl">{entry.avatar}</span>
                      <span className="font-bold text-[#1a1a1a]">{entry.username}</span>
                      {isUser && (
                        <span className="text-[9px] font-mono-retro font-bold bg-[#ff477e] text-white px-1.5 py-0.5 uppercase">
                          YOU
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="py-3 px-2 hidden sm:table-cell font-mono-retro text-xs text-[#1a1a1a]/80">
                    {entry.badge}
                  </td>
                  <td className="py-3 px-2 hidden sm:table-cell font-mono-retro text-xs font-bold text-[#1a1a1a]">
                    Lv. {entry.level}
                  </td>
                  <td className="py-3 px-2 text-right font-mono-retro font-bold text-[#1a1a1a]">
                    {entry.xp.toLocaleString()} XP
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
