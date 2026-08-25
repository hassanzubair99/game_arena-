import React from 'react';
import { Gamepad2, Heart, Shield, Sparkles } from 'lucide-react';
import { useGame } from '../context/GameContext';

export const Footer: React.FC = () => {
  const { setCurrentView } = useGame();

  return (
    <footer className="bg-slate-950 border-t border-slate-900 text-slate-400 py-12 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
        <div className="md:col-span-1">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-indigo-600 flex items-center justify-center">
              <Gamepad2 className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-black text-white">GAMEVERSE</span>
          </div>
          <p className="text-sm text-slate-400 leading-relaxed">
            The ultimate professional browser gaming platform featuring 30+ fully playable arcade, puzzle, action, and reaction games.
          </p>
        </div>

        <div>
          <h4 className="text-white font-bold mb-4 text-sm tracking-wider uppercase">Quick Links</h4>
          <ul className="space-y-2.5 text-sm">
            <li><button onClick={() => setCurrentView('home')} className="hover:text-cyan-400 transition">Home Dashboard</button></li>
            <li><button onClick={() => setCurrentView('games')} className="hover:text-cyan-400 transition">Browse 30 Games</button></li>
            <li><button onClick={() => setCurrentView('leaderboard')} className="hover:text-cyan-400 transition">Global Leaderboard</button></li>
            <li><button onClick={() => setCurrentView('achievements')} className="hover:text-cyan-400 transition">Badges & Awards</button></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-4 text-sm tracking-wider uppercase">Game Categories</h4>
          <ul className="space-y-2.5 text-sm">
            <li><button onClick={() => setCurrentView('games')} className="hover:text-cyan-400 transition">Action & Survival</button></li>
            <li><button onClick={() => setCurrentView('games')} className="hover:text-cyan-400 transition">Puzzles & Strategy</button></li>
            <li><button onClick={() => setCurrentView('games')} className="hover:text-cyan-400 transition">Arcade Classics</button></li>
            <li><button onClick={() => setCurrentView('games')} className="hover:text-cyan-400 transition">Reaction & Reflex</button></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-4 text-sm tracking-wider uppercase">Platform Status</h4>
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 text-xs space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Status</span>
              <span className="flex items-center gap-1.5 text-emerald-400 font-semibold"><span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" /> All Systems Online</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Total Games</span>
              <span className="text-white font-bold">30 Playable</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Storage</span>
              <span className="text-white font-bold">Local Sync active</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 border-t border-slate-900 text-center text-xs text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>&copy; {new Date().getFullYear()} GAMEVERSE Platform. All rights reserved. Built for high performance browser gaming.</div>
        <div className="flex items-center gap-2">
          <span>Crafted with</span>
          <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
          <span>for gamers worldwide</span>
        </div>
      </div>
    </footer>
  );
};
