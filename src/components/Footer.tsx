import React from 'react';
import { UserProfile } from '../types';
import { ArrowUp, Heart } from 'lucide-react';

interface FooterProps {
  profile: UserProfile;
}

export const Footer: React.FC<FooterProps> = ({ profile }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#080608] border-t border-white/10 py-12 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-white/5">
          
          {/* Logo & Slogan */}
          <div className="space-y-1 text-center md:text-left">
            <span className="text-xl font-black text-white tracking-wider font-heading">
              {profile.name}
            </span>
            <p className="text-xs text-gray-400">
              {profile.title} • {profile.slogan}
            </p>
          </div>

          {/* Nav Links */}
          <div className="flex flex-wrap justify-center gap-6 text-xs text-gray-400 font-heading">
            <a href="#about" className="hover:text-rose-400 transition-colors">ТАНИЛЦУУЛГА</a>
            <a href="#services" className="hover:text-rose-400 transition-colors">ҮЙЛЧИЛГЭЭ</a>
            <a href="#portfolio" className="hover:text-rose-400 transition-colors">БҮТЭЭЛҮҮД</a>
            <a href="#contact" className="hover:text-rose-400 transition-colors">ХОЛБОГДОХ</a>
          </div>

          {/* Back to top button */}
          <button
            onClick={scrollToTop}
            className="p-3 rounded-full bg-white/5 hover:bg-rose-600 text-white border border-white/10 transition-all hover:scale-110"
            title="Дээш шилжих"
          >
            <ArrowUp className="w-4 h-4" />
          </button>

        </div>

        {/* Bottom copyright row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 gap-4">
          <p>© {new Date().getFullYear()} {profile.fullName}. Бүх эрх хуулиар хамгаалагдсан.</p>
          <div className="flex items-center gap-1">
            <span>React + Tailwind CSS-ээр</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 inline" />
            <span>бүтээв.</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
