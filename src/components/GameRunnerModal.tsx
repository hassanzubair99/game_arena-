import React, { useState } from 'react';
import { ArrowLeft, RotateCcw, Volume2, VolumeX, Trophy } from 'lucide-react';
import { useGame } from '../context/GameContext';
import { GAMES_DATA } from '../data/gamesData';
import { soundManager } from '../utils/sound';

// Import all 30 game components
import { ReactionGame } from '../games/ReactionGame';
import { MemoryGame } from '../games/MemoryGame';
import { TicTacToeGame } from '../games/TicTacToeGame';
import { NumberGuessGame } from '../games/NumberGuessGame';
import { SnakeGame } from '../games/SnakeGame';
import { RpsGame } from '../games/RpsGame';
import { WordScrambleGame } from '../games/WordScrambleGame';
import { SpaceShooterGame } from '../games/SpaceShooterGame';
import { EndlessRunnerGame } from '../games/EndlessRunnerGame';
import { WhackAMoleGame } from '../games/WhackAMoleGame';
import { ColorMatchGame } from '../games/ColorMatchGame';
import { MinesweeperGame } from '../games/MinesweeperGame';
import { TrafficEscapeGame } from '../games/TrafficEscapeGame';
import { BrickBreakerGame } from '../games/BrickBreakerGame';
import { MysteryDetectiveGame } from '../games/MysteryDetectiveGame';
import { EscapeRoomGame } from '../games/EscapeRoomGame';
import { ZombieSurvivalGame } from '../games/ZombieSurvivalGame';
import { GhostHuntGame } from '../games/GhostHuntGame';
import { ArenaBattleGame } from '../games/ArenaBattleGame';
import { PatternMasterGame } from '../games/PatternMasterGame';
import { AimTrainerGame } from '../games/AimTrainerGame';
import { MiniRacingGame } from '../games/MiniRacingGame';
import { FoodCatcherGame } from '../games/FoodCatcherGame';
import { MagicSpellGame } from '../games/MagicSpellGame';
import { TreasureHuntGame } from '../games/TreasureHuntGame';
import { SlidingPuzzleGame } from '../games/SlidingPuzzleGame';
import { LuckySpinGame } from '../games/LuckySpinGame';
import { DinoJumpGame } from '../games/DinoJumpGame';
import { AsteroidDodgeGame } from '../games/AsteroidDodgeGame';
import { SimonSaysGame } from '../games/SimonSaysGame';

export const GameRunnerModal: React.FC = () => {
  const { activeGameId, setActiveGameId, stats, profile, updateProfileSettings } = useGame();
  const [resetKey, setResetKey] = useState(0);

  if (!activeGameId) return null;

  const gameMeta = GAMES_DATA.find(g => g.id === activeGameId) || {
    id: activeGameId,
    title: 'Playable Title',
    category: 'Arcade',
    description: 'Instant play browser game.'
  };

  const highScore = stats[`hs_${activeGameId}`] || 0;

  const handleReset = () => {
    soundManager.playClick();
    setResetKey(prev => prev + 1);
  };

  const renderGameComponent = () => {
    switch (activeGameId) {
      case 'reaction': return <ReactionGame key={resetKey} gameId={activeGameId} />;
      case 'memory': return <MemoryGame key={resetKey} gameId={activeGameId} />;
      case 'tictactoe': return <TicTacToeGame key={resetKey} gameId={activeGameId} />;
      case 'numberguess': return <NumberGuessGame key={resetKey} gameId={activeGameId} />;
      case 'snake': return <SnakeGame key={resetKey} gameId={activeGameId} />;
      case 'rps': return <RpsGame key={resetKey} gameId={activeGameId} />;
      case 'wordscramble': return <WordScrambleGame key={resetKey} gameId={activeGameId} />;
      case 'spaceshooter': return <SpaceShooterGame key={resetKey} gameId={activeGameId} />;
      case 'endlessrunner': return <EndlessRunnerGame key={resetKey} gameId={activeGameId} />;
      case 'whackamole': return <WhackAMoleGame key={resetKey} gameId={activeGameId} />;
      case 'colormatch': return <ColorMatchGame key={resetKey} gameId={activeGameId} />;
      case 'minesweeper': return <MinesweeperGame key={resetKey} gameId={activeGameId} />;
      case 'trafficescape': return <TrafficEscapeGame key={resetKey} gameId={activeGameId} />;
      case 'brickbreaker': return <BrickBreakerGame key={resetKey} gameId={activeGameId} />;
      case 'mysterydetective': return <MysteryDetectiveGame key={resetKey} gameId={activeGameId} />;
      case 'escaperoom': return <EscapeRoomGame key={resetKey} gameId={activeGameId} />;
      case 'zombiesurvival': return <ZombieSurvivalGame key={resetKey} gameId={activeGameId} />;
      case 'ghosthunt': return <GhostHuntGame key={resetKey} gameId={activeGameId} />;
      case 'arenabattle': return <ArenaBattleGame key={resetKey} gameId={activeGameId} />;
      case 'patternmaster': return <PatternMasterGame key={resetKey} gameId={activeGameId} />;
      case 'aimtrainer': return <AimTrainerGame key={resetKey} gameId={activeGameId} />;
      case 'miniracing': return <MiniRacingGame key={resetKey} gameId={activeGameId} />;
      case 'foodcatcher': return <FoodCatcherGame key={resetKey} gameId={activeGameId} />;
      case 'magicspell': return <MagicSpellGame key={resetKey} gameId={activeGameId} />;
      case 'treasurehunt': return <TreasureHuntGame key={resetKey} gameId={activeGameId} />;
      case 'slidingpuzzle': return <SlidingPuzzleGame key={resetKey} gameId={activeGameId} />;
      case 'luckyspin': return <LuckySpinGame key={resetKey} gameId={activeGameId} />;
      case 'dinojump': return <DinoJumpGame key={resetKey} gameId={activeGameId} />;
      case 'asteroiddodge': return <AsteroidDodgeGame key={resetKey} gameId={activeGameId} />;
      case 'simonsays': return <SimonSaysGame key={resetKey} gameId={activeGameId} />;
      default: return <div className="text-center py-12 text-[#1a1a1a]">Game loaded.</div>;
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#1a1a1a]/85 backdrop-blur-sm flex flex-col overflow-y-auto p-2 sm:p-6">
      <div className="w-full max-w-5xl mx-auto bg-[#fffef2] border-[3px] border-[#1a1a1a] shadow-[10px_10px_0_#1a1a1a] flex flex-col my-auto overflow-hidden">
        {/* Game Header Bar */}
        <div className="bg-[#ffffff] border-b-[3px] border-[#1a1a1a] px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-4 sticky top-0 z-20">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setActiveGameId(null)}
              className="neo-btn text-xs py-2 px-4 flex items-center gap-1.5 shadow-[2px_2px_0_#1a1a1a]"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>
            <div>
              <h2 className="font-gaegu text-3xl sm:text-4xl text-[#1a1a1a] leading-none">
                {gameMeta.title}
              </h2>
              <span className="meta-label text-[#4d96ff] font-bold">{gameMeta.category} // ARCADE</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="bg-[#fffef2] border-2 border-[#1a1a1a] px-3 py-1.5 text-xs font-mono-retro font-bold text-[#1a1a1a] flex items-center gap-1.5 shadow-[2px_2px_0_#ffb703]">
              <Trophy className="w-4 h-4 text-[#ffb703]" />
              <span>HIGH SCORE: {highScore}</span>
            </div>

            <button
              onClick={handleReset}
              className="neo-btn !bg-white !text-[#1a1a1a] text-xs py-2 px-3 shadow-[2px_2px_0_#1a1a1a]"
              title="Restart"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Restart</span>
            </button>

            <button
              onClick={() => updateProfileSettings({ soundEnabled: !profile.soundEnabled })}
              className="neo-btn !bg-white !text-[#1a1a1a] text-xs py-2 px-3 shadow-[2px_2px_0_#1a1a1a]"
              title="Sound"
            >
              {profile.soundEnabled ? <Volume2 className="w-3.5 h-3.5 text-[#2b7a0b]" /> : <VolumeX className="w-3.5 h-3.5 text-[#ff477e]" />}
            </button>
          </div>
        </div>

        {/* Game Canvas Container */}
        <div className="p-4 sm:p-8 flex items-center justify-center bg-[#fffef2]">
          <div className="w-full bg-white border-2 border-[#1a1a1a] p-4 sm:p-8 shadow-[6px_6px_0_#1a1a1a]">
            {renderGameComponent()}
          </div>
        </div>
      </div>
    </div>
  );
};
