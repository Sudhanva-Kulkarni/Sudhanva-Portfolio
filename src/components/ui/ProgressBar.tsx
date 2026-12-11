'use client';

import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';

/**
 * Top viewport scroll progress indicator animated via transform scaleX.
 */
export function ProgressBar() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 280,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-2 bg-neo-green z-[60] border-b-2 border-black origin-left pointer-events-none"
      style={{
        scaleX: prefersReducedMotion ? scrollYProgress : smoothProgress,
      }}
    />
  );
}
