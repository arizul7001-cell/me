import React from 'react';
import { UserProfile, ThemeMode } from '../types';
import { heroBgAsset, profileAvatarAsset } from '../data/portfolioData';
import { Gamepad2, Swords, Award, Sparkles, ExternalLink } from 'lucide-react';

interface HeroProps {
  profile: UserProfile;
  theme: ThemeMode;
  onOpenGame: () => void;
}

export const Hero: React.FC<HeroProps> = ({ profile, theme, onOpenGame }) => {
  const getThemeGradient = () => {
    if (theme === 'purple') return 'from-purple-950/90 via-[#0d0a0d]/90 to-[#0d0a0d]';
    if (theme === 'gold') return 'from-amber-950/80 via-[#0d0a0d]/90 to-[#0d0a0d]';
    return 'from-rose-950/90 via-[#0d0a0d]/90 to-[#0d0a0d]';
  };

  return (
    <section className="relative min-h-screen pt-28 pb-16 flex flex-col justify-between overflow-hidden">
      {/* Cinematic Background Image Layer */}
      <div className="absolute inset-0 z-0 opacity-40 mix-blend-luminosity hover:opacity-50 transition-opacity duration-700">
        <img
          src={heroBgAsset}
          alt="Hero Background"
          className="w-full h-full object-cover object-right md:object-center"
          referrerPolicy="no-referrer"
        />
      </div>

      {/* Dynamic Overlay Radial Gradients */}
      <div className={`absolute inset-0 z-0 bg-gradient-to-r ${getThemeGradient()}`} />
      <div className="absolute inset-0 z-0 bg-gradient-to-t from-[#0d0a0d] via-transparent to-transparent" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-rose-600/15 blur-[140px] rounded-full pointer-events-none" />

      {/* Main Hero Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-12 flex-1 flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Hero Content */}
          <div className="lg:col-span-8 space-y-6">
            {/* Tag Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-950/80 border border-rose-500/30 text-rose-300 text-xs font-bold tracking-widest uppercase">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>{profile.fullName} / {profile.title}</span>
            </div>

            {/* Giant Title */}
            <div className="space-y-1">
              <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black tracking-tight text-white uppercase leading-none font-heading text-glow">
                {profile.slogan.split('.').map((part, idx) => (
                  part.trim() ? (
                    <span key={idx} className="block hover:translate-x-2 transition-transform duration-300 cursor-default">
                      {part.trim()}.
                    </span>
                  ) : null
                ))}
              </h1>
            </div>

            {/* Subtitle */}
            <p className="max-w-2xl text-base sm:text-lg text-gray-300 leading-relaxed font-normal pt-2">
              {profile.subSlogan}
            </p>

            {/* CTA Action Row */}
            <div className="pt-4 flex flex-wrap items-center gap-3 sm:gap-4">
              {/* Street Fighter Live Play Button */}
              <button
                onClick={onOpenGame}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl text-xs sm:text-sm font-black uppercase tracking-wider text-white shadow-xl bg-gradient-to-r from-rose-600 via-red-600 to-amber-600 hover:from-rose-500 hover:to-amber-500 hover:scale-105 active:scale-95 transition-all duration-300 font-heading border border-amber-400/30 shadow-rose-950/50"
              >
                <Swords className="w-4 h-4 animate-bounce text-amber-200" />
                <span>STREET FIGHTER ТОГЛОХ</span>
                <ExternalLink className="w-3.5 h-3.5 text-amber-200" />
              </button>

              {/* View Projects CTA */}
              <a
                href="#portfolio"
                className="inline-flex items-center justify-center px-5 py-3.5 rounded-xl text-xs font-black uppercase tracking-wider text-white bg-black/80 hover:bg-black border border-white/20 hover:border-white/50 transition-all duration-300 font-heading"
              >
                БҮТЭЭЛҮҮД ХАРАХ
              </a>

              {/* All Games link */}
              <a
                href="#games"
                className="inline-flex items-center gap-2 px-4 py-3.5 rounded-xl text-xs font-bold text-gray-300 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 transition-all font-heading"
              >
                <Gamepad2 className="w-4 h-4 text-rose-400" />
                <span>ТОГЛООМЫН БҮС</span>
              </a>
            </div>
          </div>

          {/* Right Floating Quick Preview Card */}
          <div className="hidden lg:block lg:col-span-4">
            <div className="relative group p-6 rounded-2xl bg-gradient-to-b from-white/10 to-white/5 backdrop-blur-xl border border-white/15 shadow-2xl hover:border-rose-500/40 transition-all duration-500">
              <div className="absolute -top-3 -right-3 px-3 py-1 bg-rose-600 text-white font-black text-[10px] tracking-widest rounded-full shadow-lg font-heading">
                ACTIVE NOW
              </div>
              
              <div className="flex items-center gap-4 mb-4">
                <div className="w-14 h-14 rounded-xl overflow-hidden border-2 border-rose-500/50 p-0.5 bg-black">
                  <img
                    src={profileAvatarAsset}
                    alt={profile.fullName}
                    className="w-full h-full object-cover rounded-lg"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white font-heading">{profile.fullName}</h3>
                  <p className="text-xs text-rose-400 font-medium">{profile.title}</p>
                </div>
              </div>

              <p className="text-xs text-gray-300 leading-relaxed mb-4 italic">
                "{profile.bio.substring(0, 110)}..."
              </p>

              <div className="flex flex-wrap gap-1.5 pt-2 border-t border-white/10">
                {profile.skills.slice(0, 4).map((skill, idx) => (
                  <span key={idx} className="px-2.5 py-1 text-[10px] font-medium bg-black/50 text-gray-300 rounded border border-white/10">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Metrics Row at Bottom of Hero - Matching Screenshot 1 */}
      <div className="relative z-10 border-t border-white/10 bg-black/60 backdrop-blur-md py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-left">
            {/* Stat 1 */}
            <div className="space-y-1">
              <div className="text-2xl sm:text-4xl font-black text-white tracking-tight font-heading">
                {profile.stats.experience}
              </div>
              <div className="text-xs font-extrabold uppercase text-gray-400 tracking-wider">
                НИЙТ ТУРШЛАГА
              </div>
            </div>

            {/* Stat 2 */}
            <div className="space-y-1 border-l border-white/10 pl-4 sm:pl-6">
              <div className="text-2xl sm:text-4xl font-black text-white tracking-tight font-heading">
                {profile.stats.projectsCount}
              </div>
              <div className="text-xs font-extrabold uppercase text-gray-400 tracking-wider">
                ТӨСӨЛ & ХАРИЛЦАГЧИД
              </div>
            </div>

            {/* Stat 3 */}
            <div className="space-y-1 border-l border-white/10 pl-4 sm:pl-6">
              <div className="text-2xl sm:text-4xl font-black text-white tracking-tight font-heading">
                {profile.stats.studentsCount}
              </div>
              <div className="text-xs font-extrabold uppercase text-gray-400 tracking-wider">
                ҮЛГЭР ЖИШЭЭ СУРАГЧ
              </div>
            </div>

            {/* Stat 4 */}
            <div className="space-y-1 border-l border-white/10 pl-4 sm:pl-6">
              <div className="text-2xl sm:text-4xl font-black text-rose-400 tracking-tight font-heading">
                {profile.stats.satisfactionRate}
              </div>
              <div className="text-xs font-extrabold uppercase text-gray-400 tracking-wider">
                ХҮРЭХ НҮҮР / CONVERSION
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
