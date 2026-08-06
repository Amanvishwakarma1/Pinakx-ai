import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitType from 'split-type';

gsap.registerPlugin(ScrollTrigger);

/**
 * Split element into characters/words and animate stagger reveal on scroll
 */
export const initTextSplitAnimation = (element: HTMLElement, triggerElement?: HTMLElement) => {
  if (!element) return;

  const split = new SplitType(element, { types: 'chars,words' });
  const chars = split.chars;

  if (!chars || chars.length === 0) return;

  gsap.fromTo(
    chars,
    {
      opacity: 0,
      y: 40,
      rotateX: -45,
      filter: 'blur(8px)',
    },
    {
      opacity: 1,
      y: 0,
      rotateX: 0,
      filter: 'blur(0px)',
      duration: 1,
      stagger: 0.02,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: triggerElement || element,
        start: 'top 85%',
        toggleActions: 'play none none reverse',
      },
    }
  );

  return split;
};

/**
 * Fade Up element on scroll with optional delay & stagger
 */
export const initFadeUpAnimation = (targets: string | HTMLElement | HTMLElement[], trigger?: HTMLElement) => {
  gsap.fromTo(
    targets,
    {
      opacity: 0,
      y: 60,
    },
    {
      opacity: 1,
      y: 0,
      duration: 1.2,
      stagger: 0.15,
      ease: 'power4.out',
      scrollTrigger: {
        trigger: trigger || (typeof targets === 'string' ? targets : undefined),
        start: 'top 85%',
        toggleActions: 'play none none reverse',
      },
    }
  );
};

/**
 * Image Mask Reveal with clip-path
 */
export const initImageRevealAnimation = (element: HTMLElement) => {
  if (!element) return;

  gsap.fromTo(
    element,
    {
      clipPath: 'polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)',
      scale: 1.15,
      filter: 'blur(10px)',
    },
    {
      clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
      scale: 1,
      filter: 'blur(0px)',
      duration: 1.4,
      ease: 'expo.out',
      scrollTrigger: {
        trigger: element,
        start: 'top 80%',
        toggleActions: 'play none none reverse',
      },
    }
  );
};
