export type GameCategory = 'All' | 'Arcade' | 'Puzzle' | 'Action' | 'Reaction' | 'Mystery';

export interface GameItem {
  id: string;
  title: string;
  category: GameCategory;
  description: string;
  icon: string;
  difficulty: 'Easy' | 'Medium' | 'Hard' | 'Expert';
  rating: number;
  plays: number;
  featured?: boolean;
}

export interface UserProfile {
  username: string;
  avatar: string;
  coins: number;
  xp: number;
  level: number;
  streak: number;
  lastLoginDate: string;
  favorites: string[];
  recentlyPlayed: string[];
  unlockedAchievements: string[];
  soundEnabled: boolean;
  musicEnabled: boolean;
  darkMode: boolean;
  spinAvailableDate: string;
  mysteryBoxAvailable: boolean;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  rewardCoins: number;
  rewardXp: number;
  condition: (profile: UserProfile, stats: Record<string, number>) => boolean;
}

export interface LeaderboardEntry {
  rank: number;
  username: string;
  avatar: string;
  xp: number;
  level: number;
  badge: string;
  isUser?: boolean;
}

export interface GameStats {
  gamesPlayed: number;
  totalScore: number;
  highScores: Record<string, number>;
  wins: number;
  losses: number;
}
