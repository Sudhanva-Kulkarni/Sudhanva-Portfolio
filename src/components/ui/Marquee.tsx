'use client';

import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface MarqueeProps {
  text: string;
}

/**
 * Full-width neo-brutalist blue marquee banner that pauses on hover and
 * respects prefers-reduced-motion.
 */
export function Marquee({ text }: MarqueeProps) {
  const prefersReducedMotion = useReducedMotion();
  const [paused, setPaused] = useState(false);

  return (
    <div
      className="border-b-4 border-black bg-neo-blue py-3 relative z-20 overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="font-mono font-bold text-xl md:text-2xl text-white whitespace-nowrap overflow-hidden">
        {prefersReducedMotion ? (
          <div className="px-4 text-center truncate">{text}</div>
        ) : (
          <motion.div
            className="flex w-max will-change-transform"
            animate={paused ? undefined : { x: ['0%', '-50%'] }}
            transition={{
              repeat: Infinity,
              repeatType: 'loop',
              duration: 28,
              ease: 'linear',
            }}
          >
            <span className="pr-8">{text}</span>
            <span className="pr-8" aria-hidden="true">
              {text}
            </span>
          </motion.div>
        )}
      </div>
    </div>
  );
}
