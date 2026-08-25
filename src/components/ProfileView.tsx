import React, { useState } from 'react';
import { User, Trophy, Coins, Flame, Award, Edit3, Check, Gamepad2 } from 'lucide-react';
import { useGame } from '../context/GameContext';
import { GAMES_DATA } from '../data/gamesData';

export const ProfileView: React.FC = () => {
  const { profile, stats, updateProfileSettings } = useGame();
  const [isEditing, setIsEditing] = useState(false);
  const [usernameInput, setUsernameInput] = useState(profile.username);
  const [selectedAvatar, setSelectedAvatar] = useState(profile.avatar);

  const avatars = ['🎮', '👾', '🚀', '🐱', '🦁', '🦊', '⚡', '🤖', '🔥', '🏆', '⭐', '🐉'];

  const handleSave = () => {
    if (usernameInput.trim()) {
      updateProfileSettings({ username: usernameInput.trim(), avatar: selectedAvatar });
    }
    setIsEditing(false);
  };

  const nextLevelXp = profile.level * 300;
  const xpPercent = Math.min(100, Math.round((profile.xp / nextLevelXp) * 100));

  return (
    <div className="space-y-8 pb-12 max-w-4xl mx-auto">
      {/* Profile Banner */}
      <div className="bg-white border-[3px] border-[#1a1a1a] p-6 sm:p-8 shadow-[6px_6px_0_#4d96ff]">
        <div className="flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
          <div className="w-24 h-24 bg-[#eefbff] border-[3px] border-[#1a1a1a] shadow-[4px_4px_0_#1a1a1a] flex items-center justify-center text-5xl shrink-0">
            {profile.avatar}
          </div>

          <div className="flex-1 w-full">
            {isEditing ? (
              <div className="space-y-4">
                <input
                  type="text"
                  value={usernameInput}
                  onChange={(e) => setUsernameInput(e.target.value)}
                  className="neo-search w-full max-w-sm text-base font-bold"
                  placeholder="Enter username"
                />
                <div className="flex flex-wrap gap-2 justify-center sm:justify-start">
                  {avatars.map((av) => (
                    <button
                      key={av}
                      onClick={() => setSelectedAvatar(av)}
                      className={`w-10 h-10 border-2 border-[#1a1a1a] flex items-center justify-center text-xl transition-all ${
                        selectedAvatar === av 
                          ? 'bg-[#ff477e] text-white shadow-[2px_2px_0_#1a1a1a] -translate-y-0.5' 
                          : 'bg-white hover:bg-[#fffef2]'
                      }`}
                    >
                      {av}
                    </button>
                  ))}
                </div>
                <button
                  onClick={handleSave}
                  className="neo-btn neo-btn-accent text-xs py-2 px-6 flex items-center gap-2 mx-auto sm:mx-0 shadow-[3px_3px_0_#1a1a1a]"
                >
                  <Check className="w-4 h-4" /> Save Profile
                </button>
              </div>
            ) : (
              <div>
                <div className="flex items-center justify-center sm:justify-start gap-3 mb-1">
                  <h1 className="font-gaegu text-4xl sm:text-5xl text-[#1a1a1a] leading-none">
                    {profile.username}
                  </h1>
                  <button
                    onClick={() => setIsEditing(true)}
                    className="p-1.5 border-2 border-[#1a1a1a] bg-white hover:bg-[#fffef2] shadow-[2px_2px_0_#1a1a1a] transition"
                    title="Edit Profile"
                  >
                    <Edit3 className="w-3.5 h-3.5 text-[#1a1a1a]" />
                  </button>
                </div>
                <p className="meta-label text-[#4d96ff] font-bold mb-3">
                  Level {profile.level} Arcade Master
                </p>

                {/* XP Progress Bar */}
                <div className="space-y-1 max-w-md">
                  <div className="flex justify-between text-xs font-mono-retro font-bold text-[#1a1a1a]/80">
                    <span>PROGRESSION</span>
                    <span>{profile.xp} / {nextLevelXp} XP</span>
                  </div>
                  <div className="w-full bg-white border-2 border-[#1a1a1a] h-3.5 overflow-hidden">
                    <div 
                      className="bg-[#4d96ff] h-full transition-all duration-300"
                      style={{ width: `${xpPercent}%` }}
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Stats Counter Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white border-2 border-[#1a1a1a] p-4 text-center shadow-[4px_4px_0_#1a1a1a]">
          <Coins className="w-6 h-6 text-[#ffb703] mx-auto mb-1" />
          <div className="font-gaegu text-3xl sm:text-4xl text-[#1a1a1a] leading-none">{profile.coins}</div>
          <div className="meta-label mt-1 text-[10px]">Coins Stored</div>
        </div>

        <div className="bg-white border-2 border-[#1a1a1a] p-4 text-center shadow-[4px_4px_0_#1a1a1a]">
          <Trophy className="w-6 h-6 text-[#4d96ff] mx-auto mb-1" />
          <div className="font-gaegu text-3xl sm:text-4xl text-[#1a1a1a] leading-none">{stats.gamesPlayed || 0}</div>
          <div className="meta-label mt-1 text-[10px]">Games Played</div>
        </div>

        <div className="bg-white border-2 border-[#1a1a1a] p-4 text-center shadow-[4px_4px_0_#1a1a1a]">
          <Flame className="w-6 h-6 text-[#ff477e] mx-auto mb-1" />
          <div className="font-gaegu text-3xl sm:text-4xl text-[#1a1a1a] leading-none">{profile.streak} Days</div>
          <div className="meta-label mt-1 text-[10px]">Daily Streak</div>
        </div>

        <div className="bg-white border-2 border-[#1a1a1a] p-4 text-center shadow-[4px_4px_0_#1a1a1a]">
          <Award className="w-6 h-6 text-[#2b7a0b] mx-auto mb-1" />
          <div className="font-gaegu text-3xl sm:text-4xl text-[#1a1a1a] leading-none">{profile.unlockedAchievements.length}</div>
          <div className="meta-label mt-1 text-[10px]">Badges Won</div>
        </div>
      </div>

      {/* Recently Played Section */}
      <div className="bg-white border-[3px] border-[#1a1a1a] p-6 shadow-[6px_6px_0_#1a1a1a]">
        <h3 className="font-gaegu text-3xl text-[#1a1a1a] mb-4 flex items-center gap-2">
          <Gamepad2 className="w-6 h-6 text-[#4d96ff]" /> Recent Activity Log
        </h3>
        
        {profile.recentlyPlayed.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {profile.recentlyPlayed.map((gameId) => {
              const game = GAMES_DATA.find(g => g.id === gameId);
              if (!game) return null;
              return (
                <div key={game.id} className="bg-[#fffef2] border-2 border-[#1a1a1a] p-3 flex items-center gap-3">
                  <div className="w-8 h-8 bg-white border border-[#1a1a1a] flex items-center justify-center text-base">
                    🎮
                  </div>
                  <div>
                    <div className="font-gaegu text-xl text-[#1a1a1a] leading-tight">{game.title}</div>
                    <div className="meta-label text-[9px]">{game.category}</div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <p className="text-xs font-mono-retro text-[#1a1a1a]/70">No games logged yet today. Jump into a match!</p>
        )}
      </div>
    </div>
  );
};
