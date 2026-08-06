import React, { useRef, useState } from 'react';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  cursorText?: string;
  glowColor?: 'red' | 'cyan' | 'purple';
}

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  className = '',
  cursorText = 'VIEW',
  glowColor = 'red',
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState('perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)');

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const { left, top, width, height } = cardRef.current.getBoundingClientRect();
    const x = e.clientX - left;
    const y = e.clientY - top;

    const centerX = width / 2;
    const centerY = height / 2;

    const rotateX = ((y - centerY) / centerY) * -8;
    const rotateY = ((x - centerX) / centerX) * 8;

    setTransform(`perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`);
  };

  const handleMouseLeave = () => {
    setTransform('perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)');
  };

  const getGlowClass = () => {
    if (glowColor === 'cyan') return 'glass-card-cyan';
    return 'glass-card';
  };

  return (
    <div
      ref={cardRef}
      data-cursor="view"
      data-cursor-text={cursorText}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform,
        transition: 'transform 0.15s ease-out, border-color 0.4s ease, box-shadow 0.4s ease',
      }}
      className={`relative rounded-3xl p-8 overflow-hidden ${getGlowClass()} ${className}`}
    >
      <div className="absolute -top-24 -right-24 w-48 h-48 bg-[#ff3b30]/10 rounded-full blur-3xl pointer-events-none group-hover:bg-[#ff3b30]/25 transition-all duration-500" />
      {children}
    </div>
  );
};
