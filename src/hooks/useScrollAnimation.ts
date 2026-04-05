import { useRef } from 'react';
import { useInView, type Variant } from 'framer-motion';

interface ScrollAnimationResult {
  ref: React.RefObject<HTMLDivElement | null>;
  isInView: boolean;
  variants: { hidden: Variant; visible: Variant };
}

export function useScrollAnimation(delay: number = 0): ScrollAnimationResult {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  const variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' as const, delay },
    },
  };

  return { ref, isInView, variants };
}
