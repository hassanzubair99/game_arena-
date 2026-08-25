import React from 'react';
import { Settings, Volume2, VolumeX, Moon, Sun, RotateCcw, ShieldCheck } from 'lucide-react';
import { useGame } from '../context/GameContext';

export const SettingsView: React.FC = () => {
  const { profile, updateProfileSettings } = useGame();

  const handleReset = () => {
    if (window.confirm('Are you sure you want to reset all game data and stats? This cannot be undone.')) {
      localStorage.clear();
      window.location.reload();
    }
  };

  return (
    <div className="space-y-8 pb-12 max-w-3xl mx-auto">
      {/* Header */}
      <div className="bg-white border-[3px] border-[#1a1a1a] p-6 sm:p-8 shadow-[6px_6px_0_#1a1a1a]">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-[#fffef2] border-2 border-[#1a1a1a] flex items-center justify-center text-2xl shadow-[2px_2px_0_#1a1a1a]">
            ⚙️
          </div>
          <div>
            <span className="meta-label text-[#4d96ff] font-bold">Preferences // Config</span>
            <h1 className="font-gaegu text-4xl sm:text-5xl text-[#1a1a1a] leading-none mt-0.5">
              Platform Settings
            </h1>
          </div>
        </div>
      </div>

      {/* Settings Options List */}
      <div className="bg-white border-[3px] border-[#1a1a1a] shadow-[6px_6px_0_#1a1a1a] divide-y-2 divide-dashed divide-[#1a1a1a]">
        {/* Sound Effects */}
        <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="font-gaegu text-2xl text-[#1a1a1a] leading-none">Audio & Synthesizer SFX</div>
            <div className="meta-label text-[10px] mt-1">Web Audio API sound feedback during game actions</div>
          </div>
          <button
            onClick={() => updateProfileSettings({ soundEnabled: !profile.soundEnabled })}
            className={`neo-btn text-xs py-2 px-5 ${
              profile.soundEnabled
                ? '!bg-[#2b7a0b] !text-white !border-[#2b7a0b] !shadow-[3px_3px_0_#1a1a1a]'
                : '!bg-white !text-[#1a1a1a] !shadow-[3px_3px_0_#1a1a1a]'
            }`}
          >
            {profile.soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            <span>{profile.soundEnabled ? 'SOUND: ENABLED' : 'SOUND: MUTED'}</span>
          </button>
        </div>

        {/* Local Data Clear */}
        <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="font-gaegu text-2xl text-[#ff477e] leading-none">Wipe Progress & High Scores</div>
            <div className="meta-label text-[10px] mt-1">Clear browser local storage data, coins, and records</div>
          </div>
          <button
            onClick={handleReset}
            className="neo-btn neo-btn-accent text-xs py-2 px-5 !shadow-[3px_3px_0_#1a1a1a]"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset All Data</span>
          </button>
        </div>
      </div>

      {/* System Status Box */}
      <div className="bg-[#eefbff] border-2 border-[#1a1a1a] p-5 text-center shadow-[4px_4px_0_#1a1a1a]">
        <div className="font-mono-retro font-bold text-xs text-[#1a1a1a] flex items-center justify-center gap-2 mb-1">
          <ShieldCheck className="w-4 h-4 text-[#2b7a0b]" />
          GAMEVERSE CORE ENGINE v2.5 // RETRO SYSTEM
        </div>
        <p className="meta-label text-[10px]">
          All 30 games run 100% client-side with zero external latency.
        </p>
      </div>
    </div>
  );
};
