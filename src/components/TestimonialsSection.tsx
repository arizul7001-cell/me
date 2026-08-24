import React from 'react';
import { TestimonialItem } from '../types';
import { Star, Quote, ShieldCheck, Award } from 'lucide-react';

interface TestimonialsSectionProps {
  testimonials: TestimonialItem[];
}

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({ testimonials }) => {
  return (
    <section id="testimonials" className="py-24 relative bg-[#0d0a0d] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-950/80 border border-rose-500/30 text-rose-300 text-xs font-bold uppercase tracking-widest font-heading">
            <ShieldCheck className="w-3.5 h-3.5 text-rose-400" />
            <span>БОДИТ ҮНЭЛГЭЭ БА ИТГЭЛЦЭЛ</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight font-heading">
            ХАРИЛЦАГЧИД & СУРАГЧДЫН СЭТГЭГДЭЛ
          </h2>
          <p className="text-gray-400 text-sm max-w-xl">
            Бүтээсэн төслүүд болон Codely сургалтын сурагчдын бодит сэтгэгдлүүд.
          </p>
        </div>

        {/* 3 Review Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item) => (
            <div
              key={item.id}
              className="relative p-8 rounded-2xl bg-gradient-to-b from-white/10 to-white/5 border border-white/10 hover:border-rose-500/40 transition-all duration-300 flex flex-col justify-between shadow-xl group"
            >
              <div className="space-y-4">
                {/* Rating stars & Quote Icon */}
                <div className="flex items-center justify-between">
                  <div className="flex gap-1 text-amber-400">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <Quote className="w-8 h-8 text-rose-500/30 group-hover:text-rose-500/60 transition-colors" />
                </div>

                <p className="text-xs sm:text-sm text-gray-300 leading-relaxed italic">
                  "{item.comment}"
                </p>
              </div>

              {/* Author info */}
              <div className="flex items-center gap-3 pt-6 mt-6 border-t border-white/10">
                <img
                  src={item.avatar}
                  alt={item.name}
                  className="w-11 h-11 rounded-full object-cover border border-rose-500/40"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h3 className="text-sm font-bold text-white font-heading">{item.name}</h3>
                  <p className="text-[11px] text-rose-400 font-medium">{item.role} • {item.company}</p>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Verification banner */}
        <div className="mt-16 p-6 rounded-2xl bg-gradient-to-r from-rose-950/60 via-black to-purple-950/60 border border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-rose-600 rounded-xl text-white">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white font-heading">ОНЦЛОХ НҮҮР ХУУДАСНЫ АНГИЛАЛ</h3>
              <p className="text-xs text-gray-400">Таны төслийг олон улсын шилдэг стандарт, хурдаар хөгжүүлнэ.</p>
            </div>
          </div>

          <a
            href="#contact"
            className="px-6 py-3 rounded-lg bg-white text-black font-black text-xs uppercase tracking-wider hover:bg-rose-400 hover:text-white transition-all font-heading whitespace-nowrap"
          >
            ХАМТРАН АЖИЛЛАХ ↗
          </a>
        </div>

      </div>
    </section>
  );
};
