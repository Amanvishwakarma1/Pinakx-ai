import React, { useEffect, useRef } from 'react';
import { initTextSplitAnimation } from '../../animations/gsapHelper';

interface SectionHeaderProps {
  badge: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
  accentColor?: 'red' | 'cyan';
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  badge,
  title,
  subtitle,
  centered = true,
  accentColor = 'red',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (titleRef.current) {
      initTextSplitAnimation(titleRef.current, containerRef.current || undefined);
    }
  }, []);

  return (
    <div
      ref={containerRef}
      className={`mb-16 md:mb-24 ${centered ? 'text-center max-w-3xl mx-auto' : 'max-w-2xl'}`}
    >
      <div className="inline-flex items-center space-x-2.5 px-4 py-1.5 rounded-full border border-white/10 glass-panel mb-6">
        <span className={`w-2 h-2 rounded-full ${accentColor === 'cyan' ? 'bg-[#00f0ff]' : 'bg-[#ff3b30]'} animate-pulse`} />
        <span className="font-mono text-xs font-semibold tracking-widest text-[#8e8e93] uppercase">
          {badge}
        </span>
      </div>

      <h2
        ref={titleRef}
        className="text-4xl sm:text-5xl md:text-7xl font-bold font-display tracking-tight text-white mb-6 leading-[1.08]"
      >
        {title}
      </h2>

      {subtitle && (
        <p className="text-base sm:text-lg md:text-xl text-[#8e8e93] font-sans leading-relaxed font-light">
          {subtitle}
        </p>
      )}
    </div>
  );
};
