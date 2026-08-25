import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Gamepad2, Search, Star, Play, Heart, Filter, Sparkles } from 'lucide-react';
import { useGame } from '../context/GameContext';
import { GAMES_DATA } from '../data/gamesData';
import { GameCategory } from '../types';

export const GamesView: React.FC = () => {
  const { setActiveGameId, searchQuery, setSearchQuery, profile, toggleFavorite } = useGame();
  const [selectedCat, setSelectedCat] = useState<GameCategory>('All');
  const [difficultyFilter, setDifficultyFilter] = useState<string>('All');

  const categories: GameCategory[] = ['All', 'Arcade', 'Puzzle', 'Action', 'Reaction', 'Mystery'];
  const difficulties = ['All', 'Easy', 'Medium', 'Hard', 'Expert'];

  const filteredGames = GAMES_DATA.filter((game) => {
    const matchesSearch = game.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          game.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCat = selectedCat === 'All' || game.category === selectedCat;
    const matchesDiff = difficultyFilter === 'All' || game.difficulty === difficultyFilter;
    return matchesSearch && matchesCat && matchesDiff;
  });

  return (
    <div className="space-y-8 pb-12 max-w-6xl mx-auto">
      {/* Header Container */}
      <div className="bg-white border-[3px] border-[#1a1a1a] p-6 sm:p-8 shadow-[6px_6px_0_#1a1a1a]">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <span className="meta-label text-[#4d96ff] font-bold">Catalog // 30 Instant Titles</span>
            <h1 className="font-gaegu text-4xl sm:text-5xl text-[#1a1a1a] leading-none mt-1">
              Game Library
            </h1>
            <p className="text-xs sm:text-sm text-[#1a1a1a]/70 mt-1 max-w-xl">
              Filter by category, difficulty, or search across 30 fully playable browser titles.
            </p>
          </div>
          <div className="neo-btn !bg-[#fff5f8] !text-[#1a1a1a] !border-2 !border-[#1a1a1a] !shadow-[3px_3px_0_#ff477e] py-2 px-4 text-xs">
            {filteredGames.length} GAMES READY
          </div>
        </div>

        {/* Filters and Search Bar */}
        <div className="mt-6 pt-6 border-t-2 border-dashed border-[#1a1a1a] flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="w-full md:w-80">
            <input
              type="text"
              placeholder="SEARCH_GAME_NAME.EXE"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="neo-search w-full text-xs"
            />
          </div>

          {/* Difficulty Chips */}
          <div className="flex items-center gap-1.5 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
            <span className="meta-label mr-1 hidden sm:inline">DIFF:</span>
            {difficulties.map((diff) => (
              <button
                key={diff}
                onClick={() => setDifficultyFilter(diff)}
                className={`neo-btn text-[10px] py-1.5 px-3 ${
                  difficultyFilter === diff
                    ? '!bg-[#4d96ff] !text-white !shadow-[2px_2px_0_#1a1a1a]'
                    : '!bg-white !text-[#1a1a1a] !shadow-[2px_2px_0_#1a1a1a]'
                }`}
              >
                {diff}
              </button>
            ))}
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex items-center gap-2 mt-4 overflow-x-auto pb-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCat(cat)}
              className={`font-gaegu text-xl px-4 py-1.5 border-2 border-[#1a1a1a] transition-all whitespace-nowrap ${
                selectedCat === cat
                  ? 'bg-[#1a1a1a] text-white shadow-[3px_3px_0_#ff477e] -translate-y-0.5'
                  : 'bg-white text-[#1a1a1a] hover:bg-[#fffef2] shadow-[2px_2px_0_#1a1a1a]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Games Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredGames.map((game) => {
          const isFavorite = profile.favorites.includes(game.id);
          return (
            <div
              key={game.id}
              className="neo-card neo-card-interactive flex flex-col justify-between group"
            >
              {/* Category Tag */}
              <span className="neo-tag bg-[#1a1a1a] text-white">
                {game.category}
              </span>

              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="w-10 h-10 bg-[#eefbff] border-2 border-[#1a1a1a] shadow-[2px_2px_0_#1a1a1a] flex items-center justify-center text-xl group-hover:scale-110 transition-transform">
                    🕹️
                  </div>
                  <button
                    onClick={() => toggleFavorite(game.id)}
                    className={`p-1.5 border-2 border-[#1a1a1a] transition ${
                      isFavorite ? 'bg-[#ff477e] text-white shadow-[2px_2px_0_#1a1a1a]' : 'bg-white text-[#1a1a1a] hover:bg-[#ff477e]/20'
                    }`}
                    title="Favorite"
                  >
                    <Heart className={`w-3.5 h-3.5 ${isFavorite ? 'fill-white' : ''}`} />
                  </button>
                </div>

                <h3 className="font-gaegu text-2xl text-[#1a1a1a] group-hover:text-[#4d96ff] transition-colors leading-tight">
                  {game.title}
                </h3>
                <p className="text-xs text-[#1a1a1a]/70 leading-relaxed mt-1 line-clamp-2">
                  {game.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t-2 border-dashed border-[#1a1a1a]/30 space-y-3">
                <div className="flex items-center justify-between text-[11px] font-mono-retro font-bold text-[#1a1a1a]/80">
                  <span className="flex items-center gap-1 text-[#ffb703]">
                    <Star className="w-3.5 h-3.5 fill-[#ffb703]" /> {game.rating}
                  </span>
                  <span className="bg-[#fffef2] border border-[#1a1a1a] px-1.5 py-0.5 uppercase text-[10px]">
                    {game.difficulty}
                  </span>
                </div>

                <button
                  onClick={() => setActiveGameId(game.id)}
                  className="neo-btn neo-btn-accent w-full text-xs py-2 shadow-[3px_3px_0_#1a1a1a]"
                >
                  <Play className="w-3.5 h-3.5 fill-white" />
                  <span>Play Game</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {filteredGames.length === 0 && (
        <div className="bg-white border-[3px] border-[#1a1a1a] p-12 text-center shadow-[6px_6px_0_#1a1a1a]">
          <div className="text-5xl mb-3">👾</div>
          <h3 className="font-gaegu text-3xl text-[#1a1a1a]">No matching games found</h3>
          <p className="meta-label mt-1">Try searching another title or clearing filters.</p>
        </div>
      )}
    </div>
  );
};
