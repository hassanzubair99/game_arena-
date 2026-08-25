import React from 'react';
import { 
  Gamepad2, Trophy, Award, User, Settings, Disc, Gift, 
  Search, Flame, Coins, Sun, Moon 
} from 'lucide-react';
import { useGame } from '../context/GameContext';

export const Navbar: React.FC = () => {
  const { 
    profile, 
    currentView, 
    setCurrentView, 
    searchQuery, 
    setSearchQuery, 
    setShowMysteryModal, 
    setShowSpinModal,
    updateProfileSettings 
  } = useGame();

  const navItems = [
    { id: 'home', label: 'Home', icon: Gamepad2 },
    { id: 'games', label: 'Games', icon: Gamepad2 },
    { id: 'leaderboard', label: 'Leaderboard', icon: Trophy },
    { id: 'achievements', label: 'Badges', icon: Award },
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <header className="sticky top-0 z-40 bg-slate-900/90 border-b border-slate-800 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        {/* Logo */}
        <div 
          onClick={() => setCurrentView('home')}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyan-500 via-indigo-600 to-purple-600 flex items-center justify-center shadow-lg shadow-cyan-500/20 group-hover:scale-105 transition transform">
            <Gamepad2 className="w-7 h-7 text-white" />
          </div>
          <div>
            <span className="text-2xl font-black tracking-wider bg-gradient-to-r from-cyan-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">
              GAMEVERSE
            </span>
            <span className="block text-[10px] font-semibold text-slate-400 tracking-widest uppercase">
              30+ Pro Games Hub
            </span>
          </div>
        </div>

        {/* Search bar (visible on games or home) */}
        <div className="hidden md:flex items-center flex-1 max-w-md relative">
          <Search className="absolute left-4 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search 30+ games..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              if (currentView !== 'games') setCurrentView('games');
            }}
            className="w-full bg-slate-800/80 border border-slate-700/80 rounded-2xl pl-11 pr-4 py-2.5 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-cyan-500 transition shadow-inner"
          />
        </div>

        {/* Quick Stats & Rewards */}
        <div className="flex items-center gap-3">
          {/* Mystery Box Button */}
          <button
            onClick={() => setShowMysteryModal(true)}
            className="hidden sm:flex items-center gap-1.5 bg-purple-500/10 hover:bg-purple-500/20 border border-purple-500/30 px-3.5 py-2 rounded-xl text-purple-300 text-xs font-bold transition shadow-sm"
          >
            <Gift className="w-4 h-4 text-purple-400 animate-pulse" />
            <span>Mystery</span>
          </button>

          {/* Lucky Spin Button */}
          <button
            onClick={() => setShowSpinModal(true)}
            className="hidden sm:flex items-center gap-1.5 bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 px-3.5 py-2 rounded-xl text-cyan-300 text-xs font-bold transition shadow-sm"
          >
            <Disc className="w-4 h-4 text-cyan-400 animate-spin" style={{ animationDuration: '8s' }} />
            <span>Spin</span>
          </button>

          {/* Streak Badge */}
          <div className="flex items-center gap-1 bg-amber-500/10 border border-amber-500/20 px-3 py-2 rounded-xl text-amber-400 text-xs font-bold">
            <Flame className="w-4 h-4 text-amber-500" />
            <span>{profile.streak}d</span>
          </div>

          {/* Coins Balance */}
          <div className="flex items-center gap-1 bg-amber-500/15 border border-amber-500/30 px-3.5 py-2 rounded-xl text-amber-400 text-xs font-black">
            <Coins className="w-4 h-4" />
            <span>{profile.coins}</span>
          </div>

          {/* User Level */}
          <div 
            onClick={() => setCurrentView('profile')}
            className="flex items-center gap-2 cursor-pointer bg-slate-800 hover:bg-slate-750 border border-slate-700 px-3.5 py-2 rounded-xl transition"
          >
            <span className="text-lg">{profile.avatar}</span>
            <div className="hidden lg:block text-left">
              <div className="text-xs font-bold text-white leading-none">{profile.username}</div>
              <div className="text-[10px] text-cyan-400 font-semibold mt-0.5">Lv. {profile.level}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Sub Navbar links */}
      <div className="bg-slate-950/60 border-t border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-1 overflow-x-auto no-scrollbar py-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setCurrentView(item.id);
                  if (item.id === 'games') setSearchQuery('');
                }}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition whitespace-nowrap ${
                  isActive
                    ? 'bg-cyan-500 text-slate-950 font-bold shadow-lg shadow-cyan-500/25'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
              </button>
            );
          })}

          <div className="ml-auto flex items-center gap-2">
            <button
              onClick={() => updateProfileSettings({ soundEnabled: !profile.soundEnabled })}
              className={`p-2 rounded-xl border text-xs font-semibold transition ${
                profile.soundEnabled 
                  ? 'bg-slate-800 text-cyan-400 border-cyan-500/30' 
                  : 'bg-slate-900 text-slate-500 border-slate-800'
              }`}
              title="Toggle Sound"
            >
              🔊 {profile.soundEnabled ? 'ON' : 'OFF'}
            </button>
            <button
              onClick={() => updateProfileSettings({ darkMode: !profile.darkMode })}
              className="p-2 rounded-xl border border-slate-800 bg-slate-900 text-slate-400 hover:text-white transition"
              title="Toggle Theme"
            >
              {profile.darkMode ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
