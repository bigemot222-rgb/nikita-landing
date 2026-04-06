import { useRef } from 'react';
import { useInView, type Variant } from 'framer-motion';

interface ScrollAnimationResult {
  ref: React.RefObject<HTMLDivElement | null>;
  isInView: boolean;
  variants: { hidden: Variant; visible: Variant };
}

const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;

export function useScrollAnimation(delay: number = 0): ScrollAnimationResult {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: isMobile ? '-20px' : '-80px' });

  const variants = {
    hidden: { opacity: 0, y: isMobile ? 12 : 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: isMobile ? 0.4 : 0.6, ease: 'easeOut' as const, delay: isMobile ? delay * 0.5 : delay },
    },
  };

  return { ref, isInView, variants };
}
