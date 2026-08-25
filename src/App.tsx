import React, { useState } from 'react';
import { GameProvider, useGame } from './context/GameContext';
import { Navbar } from './components/Navbar';
import { HomeView } from './components/HomeView';
import { GamesView } from './components/GamesView';
import { LeaderboardView } from './components/LeaderboardView';
import { AchievementsView } from './components/AchievementsView';
import { ProfileView } from './components/ProfileView';
import { SettingsView } from './components/SettingsView';
import { GameRunnerModal } from './components/GameRunnerModal';
import { MysteryModal } from './components/MysteryModal';
import { LuckySpinModal } from './components/LuckySpinModal';
import { RewardToast } from './components/RewardToast';
import { 
  Gamepad2, Trophy, Award, User, Settings, Volume2, VolumeX, 
  Gift, Disc, Sparkles, Menu, X, Flame 
} from 'lucide-react';

const MainLayout: React.FC = () => {
  const { 
    currentView, 
    setCurrentView, 
    profile, 
    updateProfileSettings,
    setShowMysteryModal,
    setShowSpinModal,
    setSearchQuery
  } = useGame();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Main Dashboard', icon: Gamepad2 },
    { id: 'games', label: 'Game Library', icon: Gamepad2 },
    { id: 'leaderboard', label: 'Leaderboard', icon: Trophy },
    { id: 'achievements', label: 'Earn Badges', icon: Award },
    { id: 'profile', label: 'Player Profile', icon: User },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const xpPercent = Math.min(100, Math.round((profile.xp % 1000) / 10));

  return (
    <div className="min-h-screen p-3 sm:p-6 flex flex-col justify-between selection:bg-[#ff477e] selection:text-white">
      {/* Main Neo-Brutalist Frame Container */}
      <div className="w-full max-w-[1500px] mx-auto bg-[#fffef2] neo-frame flex flex-col flex-1 relative">
        {/* Top Header */}
        <header className="border-b-[3px] border-[#1a1a1a] p-4 sm:px-8 sm:py-5 flex flex-col md:flex-row items-center justify-between gap-4 bg-[#fffef2] z-30">
          <div className="flex items-center justify-between w-full md:w-auto">
            <div 
              onClick={() => setCurrentView('home')} 
              className="cursor-pointer group flex items-center gap-3"
            >
              <div className="w-10 h-10 bg-[#1a1a1a] text-white flex items-center justify-center font-black text-xl border-2 border-[#1a1a1a] shadow-[3px_3px_0_#ff477e]">
                🎮
              </div>
              <div>
                <h1 className="font-gaegu text-3xl sm:text-4xl text-[#1a1a1a] leading-none">Gameverse</h1>
                <p className="meta-label text-[10px] sm:text-xs">Professional Game Hub // 30+ titles</p>
              </div>
            </div>

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden neo-btn p-2 text-[#1a1a1a] bg-white"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Search Box - Neo brutalist style */}
          <div className="w-full md:w-auto md:flex-1 md:max-w-md flex items-center">
            <input
              type="text"
              className="neo-search w-full"
              placeholder="SEARCH_ALL_GAMES.EXE"
              onChange={(e) => {
                setSearchQuery(e.target.value);
                if (currentView !== 'games') setCurrentView('games');
              }}
            />
          </div>

          {/* Header Quick Actions */}
          <div className="flex items-center flex-wrap gap-2 sm:gap-3 w-full md:w-auto justify-end">
            {/* Mystery Box Button */}
            <button
              onClick={() => setShowMysteryModal(true)}
              className="neo-btn text-[11px] sm:text-xs !bg-[#fff5f8] !text-[#1a1a1a] !border-2 !border-[#1a1a1a] !shadow-[3px_3px_0_#ff477e] hover:!shadow-[5px_5px_0_#ff477e]"
            >
              <Gift className="w-3.5 h-3.5 text-[#ff477e]" />
              <span className="hidden sm:inline">Mystery</span>
            </button>

            {/* Lucky Spin Button */}
            <button
              onClick={() => setShowSpinModal(true)}
              className="neo-btn text-[11px] sm:text-xs !bg-[#eefbff] !text-[#1a1a1a] !border-2 !border-[#1a1a1a] !shadow-[3px_3px_0_#4d96ff] hover:!shadow-[5px_5px_0_#4d96ff]"
            >
              <Disc className="w-3.5 h-3.5 text-[#4d96ff] animate-spin" style={{ animationDuration: '6s' }} />
              <span className="hidden sm:inline">Spin</span>
            </button>

            {/* Streak Counter */}
            <div className="neo-btn text-[11px] sm:text-xs !bg-[#fff] !text-[#1a1a1a] !border-2 !border-[#1a1a1a] !shadow-none">
              <Flame className="w-3.5 h-3.5 text-[#ff477e]" />
              <span>{profile.streak}d</span>
            </div>

            {/* Coins Counter */}
            <div className="neo-btn text-[11px] sm:text-xs !bg-[#fffef2] !text-[#1a1a1a] !border-2 !border-[#1a1a1a] !shadow-none">
              Coins: {profile.coins}
            </div>

            {/* Profile Button */}
            <button
              onClick={() => setCurrentView('profile')}
              className="neo-btn text-[11px] sm:text-xs neo-btn-accent flex items-center gap-1.5"
            >
              <span>{profile.avatar}</span>
              <span className="hidden lg:inline">{profile.username}</span>
            </button>
          </div>
        </header>

        {/* Layout Body (Sidebar + Main Content) */}
        <div className="flex flex-col md:flex-row flex-1">
          {/* Aside Sidebar */}
          <aside className={`md:w-72 lg:w-80 border-b-[3px] md:border-b-0 md:border-r-[3px] border-[#1a1a1a] p-6 flex flex-col justify-between gap-6 bg-[#fffef2] ${mobileMenuOpen ? 'block' : 'hidden md:flex'}`}>
            <nav className="flex flex-col gap-2.5">
              {navItems.map((item) => {
                const isActive = currentView === item.id;
                return (
                  <div
                    key={item.id}
                    onClick={() => {
                      setCurrentView(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`neo-nav-item ${isActive ? 'active' : ''}`}
                  >
                    <span>{item.label}</span>
                  </div>
                );
              })}
            </nav>

            {/* Status & Player Level Card */}
            <div className="space-y-4 pt-4 border-t-2 border-dashed border-[#1a1a1a]">
              <div className="bg-[#eefbff] border-2 border-[#1a1a1a] p-4 shadow-[4px_4px_0_#1a1a1a]">
                <p className="meta-label">Player Status</p>
                <div className="flex items-center justify-between mt-1">
                  <p className="font-extrabold text-base text-[#1a1a1a] flex items-center gap-1.5">
                    <span>{profile.avatar}</span> {profile.username}
                  </p>
                  <span className="meta-label text-[#4d96ff] font-bold">Lvl {String(profile.level).padStart(2, '0')}</span>
                </div>
                <div className="h-3 bg-white border-2 border-[#1a1a1a] mt-2.5 overflow-hidden">
                  <div 
                    className="h-full bg-[#4d96ff] transition-all duration-300"
                    style={{ width: `${xpPercent}%` }}
                  />
                </div>
                <div className="flex justify-between items-center text-[10px] font-mono-retro text-[#1a1a1a]/70 mt-1">
                  <span>EXP: {profile.xp % 1000}</span>
                  <span>1000 XP</span>
                </div>
              </div>

              {/* Sound Toggle Button */}
              <button
                onClick={() => updateProfileSettings({ soundEnabled: !profile.soundEnabled })}
                className="neo-btn w-full !bg-white !text-[#1a1a1a] !border-2 !border-[#1a1a1a] !shadow-[3px_3px_0_#1a1a1a] hover:!shadow-[5px_5px_0_#1a1a1a] flex items-center justify-center gap-2"
              >
                {profile.soundEnabled ? <Volume2 className="w-4 h-4 text-[#2b7a0b]" /> : <VolumeX className="w-4 h-4 text-[#ff477e]" />}
                <span>SOUND IS {profile.soundEnabled ? 'ON' : 'OFF'}</span>
              </button>
            </div>
          </aside>

          {/* Main Content Area */}
          <main className="flex-1 p-4 sm:p-8 bg-[#fffef2] overflow-y-auto">
            {currentView === 'home' && <HomeView />}
            {currentView === 'games' && <GamesView />}
            {currentView === 'leaderboard' && <LeaderboardView />}
            {currentView === 'achievements' && <AchievementsView />}
            {currentView === 'profile' && <ProfileView />}
            {currentView === 'settings' && <SettingsView />}
          </main>
        </div>
      </div>

      {/* Footer Meta Tag line */}
      <footer className="w-full max-w-[1500px] mx-auto mt-4 px-2 flex flex-col sm:flex-row items-center justify-between gap-2 font-mono-retro text-[11px] text-[#1a1a1a]/80 font-bold uppercase tracking-wider">
        <div>© 2026 GAMEVERSE SYSTEM // CRAFTED WITH PASSION FOR GAMERS</div>
        <div className="flex items-center gap-2">
          <span className="inline-block w-2 h-2 rounded-full bg-[#2b7a0b] animate-pulse"></span>
          <span>STATUS: ALL_SYSTEMS_GO // 30+ BROWSER GAMES</span>
        </div>
      </footer>

      {/* Modals & Toasts */}
      <GameRunnerModal />
      <MysteryModal />
      <LuckySpinModal />
      <RewardToast />
    </div>
  );
};

export default function App() {
  return (
    <GameProvider>
      <MainLayout />
    </GameProvider>
  );
}
