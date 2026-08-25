import React from 'react';
import { Play, Trophy, Sparkles, ChevronRight, Gamepad2, Gift, Disc, ArrowRight } from 'lucide-react';
import { useGame } from '../context/GameContext';
import { GAMES_DATA } from '../data/gamesData';
import { INITIAL_LEADERBOARD } from '../data/leaderboardData';

export const HomeView: React.FC = () => {
  const { 
    setActiveGameId, 
    setCurrentView, 
    setShowMysteryModal, 
    setShowSpinModal, 
    profile, 
    stats 
  } = useGame();

  const featuredGame = GAMES_DATA.find(g => g.id === 'spaceshooter') || GAMES_DATA[0];
  const memoryGame = GAMES_DATA.find(g => g.id === 'memory') || GAMES_DATA[1];
  const ticTacToeGame = GAMES_DATA.find(g => g.id === 'tictactoe') || GAMES_DATA[2];
  const reactionGame = GAMES_DATA.find(g => g.id === 'reaction') || GAMES_DATA[3];
  const snakeGame = GAMES_DATA.find(g => g.id === 'snake') || GAMES_DATA[4];
  const runnerGame = GAMES_DATA.find(g => g.id === 'endlessrunner') || GAMES_DATA[5];

  const combinedLeaderboard = [
    ...INITIAL_LEADERBOARD.slice(0, 3),
    { 
      rank: 4, 
      username: profile.username, 
      avatar: profile.avatar, 
      xp: profile.xp + (stats.totalScore || 0), 
      level: profile.level, 
      badge: 'Challenger', 
      isUser: true 
    }
  ].sort((a, b) => b.xp - a.xp).map((item, index) => ({ ...item, rank: index + 1 }));

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      {/* 1. Main Hero Featured Game Section */}
      <section className="bg-white border-[3px] border-[#1a1a1a] p-6 sm:p-10 shadow-[8px_8px_0_#ff477e] flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
        <div className="flex-1 z-10">
          <p className="meta-label text-[#ff477e] font-bold">Featured_Game.v1</p>
          <h2 className="font-gaegu text-5xl sm:text-7xl text-[#ff477e] leading-[0.88] mt-1 mb-3">
            Space<br />Shooter
          </h2>
          <p className="text-sm sm:text-base text-[#1a1a1a] leading-relaxed max-w-lg mb-6">
            Defend the galaxy against waves of randomized enemies. Dodge meteor fields and collect laser upgrades!
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <button
              onClick={() => setActiveGameId(featuredGame.id)}
              className="neo-btn neo-btn-accent text-xs sm:text-sm py-3 px-6 shadow-[4px_4px_0_#1a1a1a]"
            >
              <Play className="w-4 h-4 fill-white" />
              <span>Click to Start Play</span>
            </button>
            <button
              onClick={() => setCurrentView('games')}
              className="neo-btn neo-btn-white text-xs sm:text-sm py-3 px-6"
            >
              Explore 30 Games
            </button>
          </div>
        </div>

        {/* Hero Visual Icon Box */}
        <div 
          onClick={() => setActiveGameId(featuredGame.id)}
          className="w-36 h-36 sm:w-44 sm:h-44 bg-[#f4f4f4] border-[3px] border-[#1a1a1a] shadow-[6px_6px_0_#1a1a1a] flex flex-col items-center justify-center cursor-pointer hover:scale-105 transition-transform shrink-0 group"
          title="Play Space Shooter"
        >
          <div className="text-5xl sm:text-6xl group-hover:scale-110 transition-transform">🚀</div>
          <span className="font-mono-retro text-[10px] font-bold mt-2 text-[#1a1a1a] uppercase">Instant Launch</span>
        </div>
      </section>

      {/* 2. Middle Row: Two Game Cards + Global Board */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Column: Two interactive Game Cards */}
        <div className="flex flex-col gap-6">
          {/* Card 1: Memory Match */}
          <div 
            onClick={() => setActiveGameId(memoryGame.id)}
            className="neo-card neo-card-interactive cursor-pointer group"
          >
            <span className="neo-tag bg-[#1a1a1a] text-white">Logic</span>
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-gaegu text-3xl sm:text-4xl text-[#1a1a1a] group-hover:text-[#4d96ff] transition-colors leading-none">
                  {memoryGame.title}
                </h3>
                <p className="meta-label mt-1 text-[#1a1a1a]/70">Test your reflexes & memory recall today.</p>
              </div>
              <div className="w-12 h-12 bg-[#eefbff] border-2 border-[#1a1a1a] flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                🧠
              </div>
            </div>
          </div>

          {/* Card 2: Tic-Tac-Toe */}
          <div 
            onClick={() => setActiveGameId(ticTacToeGame.id)}
            className="neo-card neo-card-interactive cursor-pointer group"
          >
            <span className="neo-tag bg-[#1a1a1a] text-white">Strategy</span>
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-gaegu text-3xl sm:text-4xl text-[#1a1a1a] group-hover:text-[#ff477e] transition-colors leading-none">
                  {ticTacToeGame.title}
                </h3>
                <p className="meta-label mt-1 text-[#1a1a1a]/70">Classic match pairs and smart tactical AI.</p>
              </div>
              <div className="w-12 h-12 bg-[#fff5f8] border-2 border-[#1a1a1a] flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                ❌
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Global Board Table */}
        <div className="neo-card !bg-[#f4ffef] !border-[#2b7a0b] !shadow-[6px_6px_0_#2b7a0b] flex flex-col justify-between">
          <span className="neo-tag !bg-[#2b7a0b] !border-[#2b7a0b] text-white">Top Rank</span>
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-gaegu text-3xl text-[#1a1a1a] leading-none">Global Board</h3>
              <Trophy className="w-5 h-5 text-[#2b7a0b]" />
            </div>

            <table className="neo-table">
              <tbody>
                {combinedLeaderboard.slice(0, 4).map((entry, idx) => {
                  const isCurrentUser = entry.isUser;
                  return (
                    <tr 
                      key={entry.rank || idx}
                      className={isCurrentUser ? 'text-[#ff477e] font-extrabold bg-[#ff477e]/10' : 'text-[#1a1a1a]'}
                    >
                      <td className="py-2.5">
                        <span className="font-bold mr-2">0{entry.rank}</span>
                        <span>{entry.avatar} {entry.username}</span>
                        {isCurrentUser && <span className="ml-1 text-[10px] uppercase font-bold text-[#ff477e]">(YOU)</span>}
                      </td>
                      <td align="right" className="font-bold py-2.5">
                        {entry.xp.toLocaleString()} XP
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <button
            onClick={() => setCurrentView('leaderboard')}
            className="neo-btn mt-4 !bg-[#2b7a0b] !border-[#2b7a0b] !text-white !shadow-[3px_3px_0_#1a1a1a] text-center"
          >
            <span>View Full Leaderboard</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* 3. Daily Quest / Active Challenge Bar */}
      <section className="bg-white border-[3px] border-[#1a1a1a] p-5 sm:p-6 shadow-[6px_6px_0_#4d96ff] flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4 w-full md:w-auto">
          <div className="neo-btn !bg-white !text-[#1a1a1a] !border-2 !border-[#1a1a1a] !shadow-none py-2 px-3 shrink-0">
            QUEST
          </div>
          <div>
            <p className="font-extrabold text-base sm:text-lg text-[#1a1a1a] leading-snug">
              Play 3 Different Games Today
            </p>
            <p className="meta-label text-[#1a1a1a]/70">Reward: 150 Coins + Challenger Badge</p>
          </div>
        </div>

        <div className="flex items-center justify-between md:justify-end gap-6 w-full md:w-auto pt-2 md:pt-0 border-t md:border-t-0 border-[#1a1a1a]/20">
          <div className="font-mono-retro font-extrabold text-xl sm:text-2xl text-[#1a1a1a] tracking-wider">
            12:45:15
          </div>
          <button
            onClick={() => setShowMysteryModal(true)}
            className="neo-btn neo-btn-accent py-2.5 px-6 shadow-[4px_4px_0_#1a1a1a]"
          >
            Claim Box
          </button>
        </div>
      </section>

      {/* 4. More Instant-Play Arcade Titles Grid */}
      <div className="pt-2">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-gaegu text-3xl sm:text-4xl text-[#1a1a1a] leading-none">Instant Arcade Hall</h3>
            <p className="meta-label">Quick select from 30+ browser games</p>
          </div>
          <button 
            onClick={() => setCurrentView('games')}
            className="neo-btn text-xs !bg-[#1a1a1a] !text-white"
          >
            <span>See All 30</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {[
            { id: 'reaction', title: 'Reaction Speed', icon: '⚡', tag: 'Reflex', color: '#ff477e' },
            { id: 'snake', title: 'Snake Classic', icon: '🐍', tag: 'Arcade', color: '#2b7a0b' },
            { id: 'endlessrunner', title: 'Endless Run', icon: '🏃', tag: 'Action', color: '#ffb703' },
            { id: 'brickbreaker', title: 'Brick Break', icon: '🧱', tag: 'Retro', color: '#4d96ff' },
            { id: 'minesweeper', title: 'Mine Sweeper', icon: '💣', tag: 'Logic', color: '#1a1a1a' },
            { id: 'whackamole', title: 'Whack A Mole', icon: '🔨', tag: 'Action', color: '#ff477e' },
          ].map((game) => (
            <div
              key={game.id}
              onClick={() => setActiveGameId(game.id)}
              className="neo-card neo-card-interactive p-3.5 flex flex-col items-center justify-between text-center cursor-pointer group h-36"
            >
              <span className="neo-tag text-[9px] px-1.5 py-0.5" style={{ background: game.color }}>
                {game.tag}
              </span>
              <div className="text-3xl mt-2 group-hover:scale-125 transition-transform">{game.icon}</div>
              <div>
                <h4 className="font-gaegu text-xl text-[#1a1a1a] leading-none group-hover:text-[#4d96ff] transition-colors">
                  {game.title}
                </h4>
                <span className="font-mono-retro text-[9px] text-[#1a1a1a]/60 uppercase">Play Now</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
