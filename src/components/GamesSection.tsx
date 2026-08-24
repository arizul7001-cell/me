import React, { useState } from 'react';
import { AnimeGuesserGame } from './AnimeGuesserGame';
import { StreetFighterGame } from './StreetFighterGame';
import { Gamepad2, Swords, Sparkles, Flame, HelpCircle } from 'lucide-react';

export const GamesSection: React.FC = () => {
  const [activeGame, setActiveGame] = useState<'street-fighter' | 'anime-guesser'>('street-fighter');

  return (
    <section id="games" className="py-24 relative bg-[#0a080c] border-t border-white/5">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-rose-600/10 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-950/80 border border-rose-500/30 text-rose-300 text-xs font-bold tracking-widest uppercase font-heading">
            <Gamepad2 className="w-3.5 h-3.5 text-rose-400" />
            <span>🎮 МИНИЙ ТОГЛООМУУД</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight font-heading">
            ИНТЕРАКТИВ ТОГЛООМЫН БҮС
          </h2>

          <p className="text-xs sm:text-sm text-gray-400 font-normal leading-relaxed">
            Б. Ариунжины хөгжүүлсэн веб тоглоомуудыг эндээс шууд тоглож сонирхоорой!
          </p>

          {/* Game Selection Tabs */}
          <div className="flex justify-center pt-2">
            <div className="inline-flex p-1.5 rounded-2xl bg-white/5 border border-white/10 shadow-xl gap-2">
              <button
                onClick={() => setActiveGame('street-fighter')}
                className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-black uppercase tracking-wider font-heading transition-all duration-300 flex items-center gap-2 ${
                  activeGame === 'street-fighter'
                    ? 'bg-gradient-to-r from-rose-600 to-amber-600 text-white shadow-lg shadow-rose-900/50 scale-105'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <Swords className="w-4 h-4 text-amber-300" />
                <span>🥊 STREET FIGHTER</span>
                <span className="px-1.5 py-0.5 text-[9px] bg-red-500 text-white rounded font-bold animate-pulse">
                  HOT
                </span>
              </button>

              <button
                onClick={() => setActiveGame('anime-guesser')}
                className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-black uppercase tracking-wider font-heading transition-all duration-300 flex items-center gap-2 ${
                  activeGame === 'anime-guesser'
                    ? 'bg-gradient-to-r from-purple-600 to-rose-600 text-white shadow-lg shadow-purple-900/50 scale-105'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <HelpCircle className="w-4 h-4 text-purple-300" />
                <span>🧩 ANIME GUESSER</span>
              </button>
            </div>
          </div>
        </div>

        {/* Embedded Game Workspace */}
        <div className="flex justify-center">
          {activeGame === 'street-fighter' ? (
            <StreetFighterGame />
          ) : (
            <AnimeGuesserGame />
          )}
        </div>

      </div>
    </section>
  );
};

