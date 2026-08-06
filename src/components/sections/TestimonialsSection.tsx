import React from 'react';
import { Star, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../../constants';
import { SectionHeader } from '../common/SectionHeader';

export const TestimonialsSection: React.FC = () => {
  // Duplicate for seamless infinite marquee loop
  const marqueeItems = [...TESTIMONIALS, ...TESTIMONIALS, ...TESTIMONIALS];

  return (
    <section id="testimonials" className="relative py-28 md:py-40 bg-[#050505] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-16">
        {/* Section Header */}
        <SectionHeader
          badge="VALIDATION & IMPACT"
          title="TRUSTED BY ENTERPRISE PIONEERS"
          subtitle="Discover how leading global organizations deploy Pinakx AI cognitive swarms to transform their technical trajectory."
        />
      </div>

      {/* Marquee Row 1 (Left to Right) */}
      <div className="flex w-full overflow-hidden mb-8 group select-none">
        <div className="flex gap-6 animate-marquee group-hover:[animation-play-state:paused] shrink-0">
          {marqueeItems.map((item, idx) => (
            <div
              key={`${item.id}-row1-${idx}`}
              data-cursor="view"
              data-cursor-text="IMPACT"
              className="w-[380px] sm:w-[450px] shrink-0 glass-card rounded-3xl p-8 flex flex-col justify-between"
            >
              <div>
                {/* Rating & Quote Icon */}
                <div className="flex justify-between items-center mb-6">
                  <div className="flex space-x-1">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-[#ff3b30] fill-[#ff3b30]" />
                    ))}
                  </div>
                  <Quote className="w-6 h-6 text-white/20" />
                </div>

                <p className="text-sm sm:text-base text-white/90 leading-relaxed font-sans mb-8 italic">
                  "{item.quote}"
                </p>
              </div>

              {/* Author Row */}
              <div className="flex items-center space-x-4 border-t border-white/10 pt-4">
                <img
                  src={item.avatar}
                  alt={item.name}
                  className="w-12 h-12 rounded-full object-cover border border-white/20"
                />
                <div>
                  <div className="font-display font-bold text-sm text-white">{item.name}</div>
                  <div className="font-mono text-xs text-[#00f0ff]">{item.role}</div>
                  <div className="font-mono text-[10px] text-[#55555c]">{item.company}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Marquee Row 2 (Right to Left) */}
      <div className="flex w-full overflow-hidden group select-none">
        <div className="flex gap-6 animate-marquee-reverse group-hover:[animation-play-state:paused] shrink-0">
          {marqueeItems.map((item, idx) => (
            <div
              key={`${item.id}-row2-${idx}`}
              data-cursor="view"
              data-cursor-text="IMPACT"
              className="w-[380px] sm:w-[450px] shrink-0 glass-card rounded-3xl p-8 flex flex-col justify-between"
            >
              <div>
                <div className="flex justify-between items-center mb-6">
                  <div className="flex space-x-1">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-[#00f0ff] fill-[#00f0ff]" />
                    ))}
                  </div>
                  <Quote className="w-6 h-6 text-white/20" />
                </div>

                <p className="text-sm sm:text-base text-white/90 leading-relaxed font-sans mb-8 italic">
                  "{item.quote}"
                </p>
              </div>

              <div className="flex items-center space-x-4 border-t border-white/10 pt-4">
                <img
                  src={item.avatar}
                  alt={item.name}
                  className="w-12 h-12 rounded-full object-cover border border-white/20"
                />
                <div>
                  <div className="font-display font-bold text-sm text-white">{item.name}</div>
                  <div className="font-mono text-xs text-[#ff3b30]">{item.role}</div>
                  <div className="font-mono text-[10px] text-[#55555c]">{item.company}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
