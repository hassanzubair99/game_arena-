import { Achievement } from '../types';

export const ACHIEVEMENTS_DATA: Achievement[] = [
  {
    id: 'first_game',
    title: 'First Step',
    description: 'Play your very first game on GAMEVERSE.',
    icon: 'Gamepad2',
    rewardCoins: 50,
    rewardXp: 100,
    condition: (_, stats) => stats.gamesPlayed >= 1
  },
  {
    id: 'game_master_5',
    title: 'Arcade Explorer',
    description: 'Play 5 different games.',
    icon: 'Compass',
    rewardCoins: 100,
    rewardXp: 250,
    condition: (_, stats) => stats.uniqueGamesPlayed >= 5
  },
  {
    id: 'game_master_15',
    title: 'Game Enthusiast',
    description: 'Play at least 15 different games.',
    icon: 'Trophy',
    rewardCoins: 250,
    rewardXp: 600,
    condition: (_, stats) => stats.uniqueGamesPlayed >= 15
  },
  {
    id: 'high_roller',
    title: 'High Roller',
    description: 'Earn a total score of 1,000 across all games.',
    icon: 'Star',
    rewardCoins: 300,
    rewardXp: 500,
    condition: (_, stats) => stats.totalScore >= 1000
  },
  {
    id: 'coin_collector',
    title: 'Treasure Hunter',
    description: 'Accumulate 500 virtual coins.',
    icon: 'Coins',
    rewardCoins: 150,
    rewardXp: 300,
    condition: (profile) => profile.coins >= 500
  },
  {
    id: 'streak_3',
    title: 'Dedicated Gamer',
    description: 'Maintain a 3-day login streak.',
    icon: 'Flame',
    rewardCoins: 200,
    rewardXp: 400,
    condition: (profile) => profile.streak >= 3
  },
  {
    id: 'level_5',
    title: 'Rising Star',
    description: 'Reach Level 5.',
    icon: 'Award',
    rewardCoins: 500,
    rewardXp: 1000,
    condition: (profile) => profile.level >= 5
  }
];
