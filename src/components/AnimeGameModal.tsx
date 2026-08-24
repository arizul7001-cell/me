import React, { useState } from 'react';
import { AnimeGuesserGame } from './AnimeGuesserGame';
import { StreetFighterGame } from './StreetFighterGame';
import { Swords, HelpCircle } from 'lucide-react';

interface AnimeGameModalProps {
  onClose: () => void;
  defaultGame?: 'street-fighter' | 'anime-guesser';
}

export const AnimeGameModal: React.FC<AnimeGameModalProps> = ({ onClose, defaultGame = 'street-fighter' }) => {
  const [activeGame, setActiveGame] = useState<'street-fighter' | 'anime-guesser'>(defaultGame);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/95 backdrop-blur-2xl animate-fade-in overflow-y-auto">
      <div className={`relative w-full ${activeGame === 'street-fighter' ? 'max-w-5xl' : 'max-w-2xl'} my-auto transition-all duration-300`}>
        {/* Game Switcher Tabs in Modal */}
        <div className="flex justify-center mb-3">
          <div className="inline-flex p-1 rounded-2xl bg-black/80 border border-white/15 shadow-2xl gap-1">
            <button
              onClick={() => setActiveGame('street-fighter')}
              className={`px-4 py-1.5 rounded-xl text-xs font-black uppercase tracking-wider font-heading transition-all flex items-center gap-1.5 ${
                activeGame === 'street-fighter'
                  ? 'bg-gradient-to-r from-rose-600 to-amber-600 text-white shadow-lg'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <Swords className="w-3.5 h-3.5" />
              <span>🥊 Street Fighter</span>
            </button>

            <button
              onClick={() => setActiveGame('anime-guesser')}
              className={`px-4 py-1.5 rounded-xl text-xs font-black uppercase tracking-wider font-heading transition-all flex items-center gap-1.5 ${
                activeGame === 'anime-guesser'
                  ? 'bg-gradient-to-r from-purple-600 to-rose-600 text-white shadow-lg'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <HelpCircle className="w-3.5 h-3.5" />
              <span>🧩 Anime Guesser</span>
            </button>
          </div>
        </div>

        {activeGame === 'street-fighter' ? (
          <StreetFighterGame isModal={true} onClose={onClose} />
        ) : (
          <AnimeGuesserGame isModal={true} onClose={onClose} />
        )}
      </div>
    </div>
  );
};

