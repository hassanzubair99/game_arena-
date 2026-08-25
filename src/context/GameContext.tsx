import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserProfile } from '../types';
import { ACHIEVEMENTS_DATA } from '../data/achievementsData';
import { soundManager } from '../utils/sound';

interface GameContextType {
  profile: UserProfile;
  stats: Record<string, number>;
  activeGameId: string | null;
  setActiveGameId: (id: string | null) => void;
  currentView: string;
  setCurrentView: (view: string) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
  updateScore: (gameId: string, score: number, coinsEarned?: number) => void;
  toggleFavorite: (gameId: string) => void;
  claimSpinReward: (coins: number, xp: number) => void;
  claimMysteryBox: () => { coins: number; xp: number };
  claimAchievement: (achievementId: string) => void;
  updateProfileSettings: (updates: Partial<UserProfile>) => void;
  showRewardToast: (message: string, coins?: number, xp?: number) => void;
  rewardToast: { message: string; coins?: number; xp?: number } | null;
  showMysteryModal: boolean;
  setShowMysteryModal: (show: boolean) => void;
  showSpinModal: boolean;
  setShowSpinModal: (show: boolean) => void;
}

const defaultProfile: UserProfile = {
  username: 'PlayerOne',
  avatar: '🎮',
  coins: 250,
  xp: 120,
  level: 2,
  streak: 1,
  lastLoginDate: new Date().toDateString(),
  favorites: ['reaction', 'snake', 'spaceshooter'],
  recentlyPlayed: ['reaction', 'memory', 'snake'],
  unlockedAchievements: ['first_game'],
  soundEnabled: true,
  musicEnabled: true,
  darkMode: true,
  spinAvailableDate: '',
  mysteryBoxAvailable: true,
};

const defaultStats: Record<string, number> = {
  gamesPlayed: 5,
  uniqueGamesPlayed: 3,
  totalScore: 1250,
  wins: 4,
  losses: 1,
};

const GameContext = createContext<GameContextType | undefined>(undefined);

export const GameProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [profile, setProfile] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('gameverse_profile');
    if (saved) {
      try { return JSON.parse(saved); } catch { /* fallback */ }
    }
    return defaultProfile;
  });

  const [stats, setStats] = useState<Record<string, number>>(() => {
    const saved = localStorage.getItem('gameverse_stats');
    if (saved) {
      try { return JSON.parse(saved); } catch { /* fallback */ }
    }
    return defaultStats;
  });

  const [activeGameId, setActiveGameId] = useState<string | null>(null);
  const [currentView, setCurrentView] = useState<string>('home'); // home, games, leaderboard, achievements, profile, settings
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [rewardToast, setRewardToast] = useState<{ message: string; coins?: number; xp?: number } | null>(null);
  const [showMysteryModal, setShowMysteryModal] = useState<boolean>(false);
  const [showSpinModal, setShowSpinModal] = useState<boolean>(false);

  useEffect(() => {
    localStorage.setItem('gameverse_profile', JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    localStorage.setItem('gameverse_stats', JSON.stringify(stats));
  }, [stats]);

  useEffect(() => {
    soundManager.setEnabled(profile.soundEnabled);
  }, [profile.soundEnabled]);

  const showRewardToast = (message: string, coins?: number, xp?: number) => {
    setRewardToast({ message, coins, xp });
    setTimeout(() => {
      setRewardToast(null);
    }, 4000);
  };

  const addXpAndCoins = (addXp: number, addCoins: number) => {
    setProfile(prev => {
      const newXp = prev.xp + addXp;
      const newCoins = prev.coins + addCoins;
      const nextLevelXp = prev.level * 300;
      let newLevel = prev.level;
      if (newXp >= nextLevelXp) {
        newLevel += 1;
        soundManager.playAchievement();
        showRewardToast(`Level Up! Reached Level ${newLevel}!`, 100, 200);
      }
      return {
        ...prev,
        xp: newXp,
        coins: newCoins,
        level: newLevel,
      };
    });
  };

  const updateScore = (gameId: string, score: number, coinsEarned = 10) => {
    setStats(prev => {
      const gamesPlayed = (prev.gamesPlayed || 0) + 1;
      const totalScore = (prev.totalScore || 0) + score;
      const highScoresKey = `hs_${gameId}`;
      const currentHs = prev[highScoresKey] || 0;
      const isNewHighScore = score > currentHs;
      
      const newStats = {
        ...prev,
        gamesPlayed,
        totalScore,
        [highScoresKey]: isNewHighScore ? score : currentHs
      };

      // Check unique games played
      const playedGamesListKey = 'played_games_set';
      const playedSet: string[] = JSON.parse(localStorage.getItem(playedGamesListKey) || '[]');
      if (!playedSet.includes(gameId)) {
        playedSet.push(gameId);
        localStorage.setItem(playedGamesListKey, JSON.stringify(playedSet));
        newStats.uniqueGamesPlayed = playedSet.length;
      }

      return newStats;
    });

    setProfile(prev => {
      const recentlyPlayed = [gameId, ...prev.recentlyPlayed.filter(id => id !== gameId)].slice(0, 10);
      return { ...prev, recentlyPlayed };
    });

    addXpAndCoins(Math.max(20, Math.floor(score / 5)), coinsEarned);
    soundManager.playCoin();

    // Check achievements
    setTimeout(() => {
      checkAchievements();
    }, 200);
  };

  const checkAchievements = () => {
    ACHIEVEMENTS_DATA.forEach(ach => {
      if (!profile.unlockedAchievements.includes(ach.id)) {
        if (ach.condition(profile, stats)) {
          setProfile(prev => ({
            ...prev,
            unlockedAchievements: [...prev.unlockedAchievements, ach.id]
          }));
          addXpAndCoins(ach.rewardXp, ach.rewardCoins);
          soundManager.playAchievement();
          showRewardToast(`Achievement Unlocked: ${ach.title}!`, ach.rewardCoins, ach.rewardXp);
        }
      }
    });
  };

  const toggleFavorite = (gameId: string) => {
    soundManager.playClick();
    setProfile(prev => {
      const isFav = prev.favorites.includes(gameId);
      const favorites = isFav ? prev.favorites.filter(id => id !== gameId) : [...prev.favorites, gameId];
      return { ...prev, favorites };
    });
  };

  const claimSpinReward = (coins: number, xp: number) => {
    const today = new Date().toDateString();
    setProfile(prev => ({ ...prev, spinAvailableDate: today }));
    addXpAndCoins(xp, coins);
    soundManager.playWin();
    showRewardToast(`Lucky Spin Reward!`, coins, xp);
  };

  const claimMysteryBox = () => {
    const coins = Math.floor(Math.random() * 80) + 40;
    const xp = Math.floor(Math.random() * 150) + 50;
    setProfile(prev => ({ ...prev, mysteryBoxAvailable: false }));
    addXpAndCoins(xp, coins);
    soundManager.playWin();
    showRewardToast(`Opened Mystery Box!`, coins, xp);
    return { coins, xp };
  };

  const claimAchievement = (achievementId: string) => {
    // Already unlocked automatically, but can show toast
    soundManager.playClick();
  };

  const updateProfileSettings = (updates: Partial<UserProfile>) => {
    soundManager.playClick();
    setProfile(prev => ({ ...prev, ...updates }));
  };

  return (
    <GameContext.Provider
      value={{
        profile,
        stats,
        activeGameId,
        setActiveGameId,
        currentView,
        setCurrentView,
        searchQuery,
        setSearchQuery,
        selectedCategory,
        setSelectedCategory,
        updateScore,
        toggleFavorite,
        claimSpinReward,
        claimMysteryBox,
        claimAchievement,
        updateProfileSettings,
        showRewardToast,
        rewardToast,
        showMysteryModal,
        setShowMysteryModal,
        showSpinModal,
        setShowSpinModal,
      }}
    >
      {children}
    </GameContext.Provider>
  );
};

export const useGame = () => {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
};
