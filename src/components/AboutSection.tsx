import React from 'react';
import { UserProfile } from '../types';
import { profileAvatarAsset } from '../data/portfolioData';
import { User, Heart, Music, Film, Dribbble, Code, CheckCircle2, Trophy } from 'lucide-react';

interface AboutSectionProps {
  profile: UserProfile;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ profile }) => {
  return (
    <section id="about" className="py-24 relative bg-[#0b080b] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-16 space-y-2">
          <div className="flex items-center gap-2 text-rose-500 font-bold text-xs uppercase tracking-widest font-heading">
            <span className="w-8 h-px bg-rose-500"></span>
            <span>МИНИЙ ТҮҮХ & СОНИРХОЛ</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight font-heading">
            ТАНИЛЦУУЛГА & ХАМТИЙН УТГА
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Avatar Image Block */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Decorative Frame Glow */}
              <div className="absolute -inset-2 bg-gradient-to-tr from-rose-600 to-purple-600 rounded-3xl blur-xl opacity-30 group-hover:opacity-60 transition duration-500"></div>
              
              <div className="relative rounded-2xl overflow-hidden border-2 border-white/10 bg-black/80 aspect-square shadow-2xl">
                <img
                  src={profileAvatarAsset}
                  alt={profile.fullName}
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 scale-105 hover:scale-100"
                  referrerPolicy="no-referrer"
                />
                
                {/* Floating Experience Badge */}
                <div className="absolute bottom-4 left-4 right-4 p-4 bg-black/80 backdrop-blur-md border border-white/10 rounded-xl flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-lg bg-rose-600/20 text-rose-400 border border-rose-500/30">
                      <Trophy className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 uppercase font-semibold">САЛБАРТ</p>
                      <p className="text-sm font-black text-white font-heading">{profile.experienceYear}+ ЖИЛИЙН ТУРШЛАГА</p>
                    </div>
                  </div>
                  <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-bold bg-green-950 text-green-400 border border-green-500/30">
                    ҮНЭНЧ & БАТТАЙ
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Info Content */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-white font-heading">
                Миний нэрийг <span className="text-rose-400">{profile.fullName}</span> гэдэг.
              </h3>
              <p className="text-gray-300 text-base leading-relaxed">
                {profile.bio}
              </p>
            </div>

            {/* Personal Attributes Grid (Age, Hobbies, Music, Anime/Movies) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Age & Hobbies Card */}
              <div className="p-5 rounded-xl bg-white/5 border border-white/10 hover:border-rose-500/30 transition-all">
                <div className="flex items-center gap-2.5 text-rose-400 mb-3">
                  <Heart className="w-4 h-4" />
                  <h4 className="text-xs font-bold uppercase tracking-wider text-white font-heading">ХОББИ & НАС</h4>
                </div>
                <div className="space-y-2 text-xs text-gray-300">
                  <p><strong className="text-white">Нас:</strong> {profile.age} нас</p>
                  <p><strong className="text-white">Дуртай зүйлс:</strong> {profile.hobbies.join(', ')}</p>
                </div>
              </div>

              {/* Music Card */}
              <div className="p-5 rounded-xl bg-white/5 border border-white/10 hover:border-rose-500/30 transition-all">
                <div className="flex items-center gap-2.5 text-purple-400 mb-3">
                  <Music className="w-4 h-4" />
                  <h4 className="text-xs font-bold uppercase tracking-wider text-white font-heading">СОНСОХ ДУРТАЙ ДУУ</h4>
                </div>
                <p className="text-xs text-gray-300 leading-relaxed">
                  {profile.favoriteMusic.join(' • ')}
                </p>
              </div>

              {/* Movies & Anime Card */}
              <div className="p-5 rounded-xl bg-white/5 border border-white/10 hover:border-rose-500/30 transition-all sm:col-span-2">
                <div className="flex items-center gap-2.5 text-amber-400 mb-3">
                  <Film className="w-4 h-4" />
                  <h4 className="text-xs font-bold uppercase tracking-wider text-white font-heading">ҮЗЭХ ДУРТАЙ КИНО & АНИМЕ</h4>
                </div>
                <div className="flex flex-wrap gap-2">
                  {profile.favoriteMoviesAnime.map((item, idx) => (
                    <span key={idx} className="px-3 py-1 rounded-md bg-black/60 border border-white/10 text-xs text-amber-200">
                      🎬 {item}
                    </span>
                  ))}
                </div>
              </div>

            </div>

            {/* Skills Pills */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 font-heading">
                ЭЗЭМШСЭН УР ЧАДВАРУУД (SKILLS)
              </h4>
              <div className="flex flex-wrap gap-2">
                {profile.skills.map((skill, idx) => (
                  <div key={idx} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs text-gray-200 hover:border-rose-500/50 hover:text-white transition-all cursor-default">
                    <CheckCircle2 className="w-3.5 h-3.5 text-rose-400" />
                    <span>{skill}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
