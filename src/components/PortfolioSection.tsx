import React, { useState } from 'react';
import { ProjectItem } from '../types';
import { ExternalLink, Sparkles, Eye, X, Layers, Flame } from 'lucide-react';

interface PortfolioSectionProps {
  projects: ProjectItem[];
  onOpenGame: () => void;
}

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({ projects, onOpenGame }) => {
  const [activeTab, setActiveTab] = useState<string>('Бүгд');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const categories = ['Бүгд', 'Landing Page', 'App', 'Game', 'Design'];

  const filteredProjects = activeTab === 'Бүгд'
    ? projects
    : projects.filter((p) => p.category === activeTab);

  return (
    <section id="portfolio" className="py-24 relative bg-[#0b080b] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-rose-500 font-bold text-xs uppercase tracking-widest font-heading">
              <span className="w-8 h-px bg-rose-500"></span>
              <span>БҮТЭЭЛҮҮДИЙН САН</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight font-heading">
              ОНЦЛОХ БҮТЭЭЛҮҮД
            </h2>
          </div>

          {/* Category Filter Pills - Inspired by Screenshot 2 */}
          <div className="flex flex-wrap items-center gap-2 p-1.5 rounded-xl bg-white/5 border border-white/10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-all uppercase tracking-wider font-heading ${
                  activeTab === cat
                    ? 'bg-rose-600 text-white shadow-lg shadow-rose-900/40'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Project Cards Grid - Matching Screenshot 2 Dark Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              onClick={() => {
                if (project.category === 'Game') {
                  onOpenGame();
                } else {
                  setSelectedProject(project);
                }
              }}
              className="group relative rounded-2xl overflow-hidden bg-gradient-to-b from-white/10 to-white/5 border border-white/10 hover:border-rose-500/50 transition-all duration-500 cursor-pointer flex flex-col justify-between shadow-2xl hover:-translate-y-1.5"
            >
              {/* Image Box */}
              <div className="relative aspect-[16/10] overflow-hidden bg-black">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />

                {/* Top Badges */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                  <span className="px-3 py-1 rounded-md bg-black/80 backdrop-blur-md text-[10px] font-bold text-white border border-white/20 uppercase font-heading">
                    {project.category}
                  </span>

                  {project.isPremium && (
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-md bg-rose-600/90 backdrop-blur-md text-[10px] font-black text-white shadow-md font-heading">
                      <Sparkles className="w-3 h-3" />
                      PREMIUM
                    </span>
                  )}
                </div>

                {/* Bottom Overlay Action */}
                <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                  <div className="p-2 rounded-lg bg-rose-600 text-white shadow-lg flex items-center gap-1 text-xs font-bold">
                    <Eye className="w-4 h-4" />
                    <span>ҮЗЭХ</span>
                  </div>
                </div>
              </div>

              {/* Card Footer Content */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-rose-300 transition-colors font-heading">
                    {project.title}
                  </h3>
                  <p className="text-xs text-gray-400 line-clamp-2 leading-relaxed mb-4">
                    {project.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs">
                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.slice(0, 3).map((tag, idx) => (
                      <span key={idx} className="px-2 py-0.5 text-[10px] text-gray-300 bg-black/40 rounded border border-white/10">
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Optional metric */}
                  {project.metrics && (
                    <span className="text-[10px] font-bold text-emerald-400 flex items-center gap-1">
                      <Flame className="w-3 h-3" />
                      {project.metrics}
                    </span>
                  )}
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl animate-fade-in">
          <div className="relative w-full max-w-2xl bg-[#120f12] border border-white/20 rounded-2xl overflow-hidden shadow-2xl p-6 sm:p-8 space-y-6">
            
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 p-2 text-gray-400 hover:text-white rounded-lg bg-white/5 border border-white/10"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="aspect-video rounded-xl overflow-hidden border border-white/10 bg-black">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 text-[10px] font-bold bg-rose-600 text-white rounded font-heading">
                  {selectedProject.category}
                </span>
                {selectedProject.metrics && (
                  <span className="text-xs font-bold text-emerald-400">
                    🔥 {selectedProject.metrics}
                  </span>
                )}
              </div>

              <h3 className="text-2xl font-bold text-white font-heading">
                {selectedProject.title}
              </h3>

              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                {selectedProject.description}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/10">
              <div className="flex flex-wrap gap-2">
                {selectedProject.tags.map((tag, idx) => (
                  <span key={idx} className="px-2.5 py-1 text-xs text-gray-300 bg-white/5 rounded border border-white/10">
                    #{tag}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-2">
                {selectedProject.demoUrl && (
                  <a
                    href={selectedProject.demoUrl}
                    target={selectedProject.demoUrl.startsWith('http') ? '_blank' : '_self'}
                    rel="noopener noreferrer"
                    onClick={() => {
                      if (selectedProject.demoUrl?.startsWith('#')) {
                        setSelectedProject(null);
                      }
                    }}
                    className="px-4 py-2 rounded-lg bg-gradient-to-r from-amber-600 to-rose-600 hover:from-amber-500 hover:to-rose-500 text-white font-bold text-xs uppercase tracking-wider font-heading inline-flex items-center gap-1.5 shadow-lg"
                  >
                    <span>Шууд үзэх / Тоглох</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}

                <a
                  href="#contact"
                  onClick={() => setSelectedProject(null)}
                  className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white font-bold text-xs uppercase tracking-wider font-heading inline-flex items-center gap-1.5 border border-white/10"
                >
                  <span>Холбогдох</span>
                </a>
              </div>
            </div>

          </div>
        </div>
      )}
    </section>
  );
};
