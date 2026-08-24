import React from 'react';
import { ServiceItem } from '../types';
import { Layout, Cpu, GraduationCap, ArrowUpRight, Check } from 'lucide-react';

interface ServicesSectionProps {
  services: ServiceItem[];
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ services }) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Layout':
        return <Layout className="w-7 h-7 text-rose-400" />;
      case 'Cpu':
        return <Cpu className="w-7 h-7 text-purple-400" />;
      case 'GraduationCap':
        return <GraduationCap className="w-7 h-7 text-amber-400" />;
      default:
        return <Layout className="w-7 h-7 text-rose-400" />;
    }
  };

  return (
    <section id="services" className="py-24 relative bg-[#0d0a0d] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title Header */}
        <div className="flex flex-col items-start mb-16 space-y-2">
          <div className="flex items-center gap-2 text-rose-500 font-bold text-xs uppercase tracking-widest font-heading">
            <span className="w-8 h-px bg-rose-500"></span>
            <span>ҮЙЛЧИЛГЭЭ БА МЭРГЭШИЛ</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight font-heading">
            ҮЙЛЧИЛГЭЭ БА БҮТЭЭГДЭХҮҮН
          </h2>
          <p className="text-gray-400 text-sm max-w-xl pt-1">
            Таны бизнес болон суралцах зорилгод хамгийн өндөр борлуулалт, практик үр дүн авчрах шийдлүүд.
          </p>
        </div>

        {/* 3 Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              key={service.id}
              className="relative group p-8 rounded-2xl bg-gradient-to-b from-white/10 to-white/5 backdrop-blur-md border border-white/10 hover:border-rose-500/50 hover:-translate-y-2 transition-all duration-300 flex flex-col justify-between shadow-xl"
            >
              {/* Optional Highlight Tag */}
              {service.highlightTag && (
                <div className="absolute -top-3 right-6 px-3 py-1 rounded-full bg-rose-600 text-white font-black text-[10px] tracking-widest uppercase shadow-md font-heading">
                  {service.highlightTag}
                </div>
              )}

              <div>
                {/* Icon Box */}
                <div className="w-14 h-14 rounded-xl bg-black/60 border border-white/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  {getIcon(service.iconName)}
                </div>

                <h3 className="text-xl font-bold text-white mb-2 font-heading group-hover:text-rose-300 transition-colors">
                  {service.title}
                </h3>

                <p className="text-xs font-semibold text-rose-400 mb-4 font-heading">
                  {service.subtitle}
                </p>

                <p className="text-xs text-gray-300 leading-relaxed mb-6">
                  {service.description}
                </p>

                {/* Features list */}
                <div className="space-y-2.5 pt-4 border-t border-white/10 mb-8">
                  {service.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs text-gray-300">
                      <div className="mt-0.5 p-0.5 rounded bg-rose-500/20 text-rose-400">
                        <Check className="w-3 h-3" />
                      </div>
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Link */}
              <a
                href="#contact"
                className="w-full inline-flex items-center justify-between px-4 py-3 rounded-xl bg-white/5 hover:bg-rose-600 border border-white/10 hover:border-rose-600 text-xs font-bold text-white transition-all uppercase tracking-wider font-heading group-hover:shadow-lg"
              >
                <span>ҮНИЙН САНАЛ АВАХ</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
