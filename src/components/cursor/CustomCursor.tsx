import React, { useEffect, useState } from 'react';
import { motion, useSpring } from 'framer-motion';
import { useAppStore } from '../../context/useAppStore';

export const CustomCursor: React.FC = () => {
  const { cursorState, setCursor, resetCursor } = useAppStore();
  const [isVisible, setIsVisible] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const mouseX = useSpring(-100, { stiffness: 400, damping: 28 });
  const mouseY = useSpring(-100, { stiffness: 400, damping: 28 });

  const dotX = useSpring(-100, { stiffness: 1000, damping: 50 });
  const dotY = useSpring(-100, { stiffness: 1000, damping: 50 });

  useEffect(() => {
    // Check if device is small screen mobile touch-only device
    const checkMobile = () => {
      const isCoarseMobile = window.matchMedia('(pointer: coarse) and (max-width: 768px)').matches;
      setIsMobile(isCoarseMobile);
      if (!isCoarseMobile) {
        document.body.classList.add('custom-cursor-active');
      } else {
        document.body.classList.remove('custom-cursor-active');
      }
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);

    const handleMouseMove = (e: MouseEvent) => {
      if (!isVisible) setIsVisible(true);
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      dotX.set(e.clientX);
      dotY.set(e.clientY);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    // Attach listeners to interactive data attributes
    const handleMouseOver = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest('[data-cursor]') as HTMLElement;
      if (target) {
        const variant = (target.getAttribute('data-cursor') as any) || 'magnetic';
        const text = target.getAttribute('data-cursor-text') || null;
        setCursor(variant, text);
      }
    };

    const handleMouseOut = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest('[data-cursor]');
      if (target) {
        resetCursor();
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);
    document.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseout', handleMouseOut);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('resize', checkMobile);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      document.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseout', handleMouseOut);
    };
  }, [mouseX, mouseY, dotX, dotY, setCursor, resetCursor, isVisible]);

  if (isMobile) return null;

  // Compute cursor ring dimensions & styles based on variant
  const getVariantStyles = () => {
    switch (cursorState.variant) {
      case 'view':
      case 'explore':
      case 'play':
      case 'drag':
        return {
          width: 90,
          height: 90,
          backgroundColor: 'rgba(255, 59, 48, 0.95)',
          borderColor: 'transparent',
        };
      case 'magnetic':
      case 'link':
        return {
          width: 60,
          height: 60,
          backgroundColor: 'rgba(255, 255, 255, 0.1)',
          borderColor: 'rgba(255, 59, 48, 0.8)',
        };
      case 'hidden':
        return {
          width: 0,
          height: 0,
          opacity: 0,
        };
      default:
        return {
          width: 36,
          height: 36,
          backgroundColor: 'transparent',
          borderColor: 'rgba(255, 255, 255, 0.35)',
        };
    }
  };

  const ringStyles = getVariantStyles();

  return (
    <div className={`transition-opacity duration-300 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
      {/* Central Precision Dot */}
      <motion.div
        className="fixed top-0 left-0 w-3 h-3 bg-[#ff3b30] rounded-full pointer-events-none z-[99999] shadow-neon"
        style={{
          x: dotX,
          y: dotY,
          translateX: '-50%',
          translateY: '-50%',
        }}
      />

      {/* Follower Outer Ring */}
      <motion.div
        className="fixed top-0 left-0 rounded-full border border-white/50 pointer-events-none z-[99998] flex items-center justify-center text-center font-mono text-[10px] font-bold tracking-widest text-white uppercase backdrop-blur-xs transition-all duration-300"
        style={{
          x: mouseX,
          y: mouseY,
          translateX: '-50%',
          translateY: '-50%',
          width: ringStyles.width,
          height: ringStyles.height,
          backgroundColor: ringStyles.backgroundColor,
          borderColor: ringStyles.borderColor,
        }}
      >
        {cursorState.text && (
          <motion.span
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            className="px-2 drop-shadow-md"
          >
            {cursorState.text}
          </motion.span>
        )}
      </motion.div>
    </div>
  );
};
