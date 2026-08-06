import React from 'react';
import { useMagnetic } from '../../hooks/useMagnetic';
import { useAppStore } from '../../context/useAppStore';

interface MagneticButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'glass';
  size?: 'sm' | 'md' | 'lg';
  cursorText?: string;
  className?: string;
  icon?: React.ReactNode;
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  cursorText = 'EXPLORE',
  className = '',
  icon,
  onClick,
  ...props
}) => {
  const buttonRef = useMagnetic<HTMLButtonElement>(0.4);
  const { soundEnabled } = useAppStore();

  const handleButtonClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (soundEnabled) {
      try {
        const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(800, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(300, ctx.currentTime + 0.08);
        gain.gain.setValueAtTime(0.15, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0.01, ctx.currentTime + 0.08);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.08);
      } catch (err) {
        // Audio fallback
      }
    }
    if (onClick) onClick(e);
  };

  const getVariantStyles = () => {
    switch (variant) {
      case 'primary':
        return 'bg-gradient-to-r from-[#ff3b30] to-[#e63946] text-white hover:shadow-neon border border-[#ff3b30]/50';
      case 'secondary':
        return 'bg-[#111115] text-white hover:bg-[#1a1a22] border border-white/10 hover:border-[#ff3b30]/40';
      case 'outline':
        return 'bg-transparent text-white border border-white/20 hover:border-[#00f0ff] hover:text-[#00f0ff]';
      case 'glass':
        return 'glass-panel text-white hover:border-white/30 hover:bg-white/10';
      default:
        return 'bg-[#ff3b30] text-white';
    }
  };

  const getSizeStyles = () => {
    switch (size) {
      case 'sm':
        return 'px-4 py-2 text-xs font-mono tracking-wider';
      case 'md':
        return 'px-6 py-3.5 text-sm font-mono tracking-widest';
      case 'lg':
        return 'px-8 py-4 text-base font-mono tracking-widest';
    }
  };

  return (
    <button
      ref={buttonRef}
      data-cursor="magnetic"
      data-cursor-text={cursorText}
      onClick={handleButtonClick}
      className={`relative group inline-flex items-center justify-center space-x-3 rounded-full font-bold uppercase overflow-hidden transition-all duration-300 transform active:scale-95 ${getVariantStyles()} ${getSizeStyles()} ${className}`}
      {...props}
    >
      <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out pointer-events-none" />
      <span className="relative z-10">{children}</span>
      {icon && <span className="relative z-10 transform group-hover:translate-x-1 transition-transform duration-300">{icon}</span>}
    </button>
  );
};
