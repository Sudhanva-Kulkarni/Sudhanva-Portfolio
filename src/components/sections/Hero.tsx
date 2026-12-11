'use client';

import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { NeoButton } from '@/components/ui/NeoButton';
import { profile } from '@/data/profile';
import { CvModal } from './CvModal';

/**
 * Hero section featuring staggered headline reveal, typed status badge,
 * floating geometric shapes, and resume modal trigger.
 */
export function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const [cvPreviewOpen, setCvPreviewOpen] = useState(false);
  const [typedLength, setTypedLength] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }

    let current = 0;
    const interval = window.setInterval(() => {
      current += 1;
      setTypedLength(current);
      if (current >= profile.statusText.length) {
        window.clearInterval(interval);
      }
    }, 32);

    return () => window.clearInterval(interval);
  }, [prefersReducedMotion]);

  const visibleStatusText = prefersReducedMotion
    ? profile.statusText
    : profile.statusText.slice(0, typedLength);

  const topWords = profile.headlineTop.split(' ');
  const bottomWords = profile.headlineBottom.split(' ');

  return (
    <>
      <section
        id="top"
        className="min-h-screen flex flex-col justify-center items-center px-4 pt-20 relative overflow-hidden border-b-4 border-black"
      >
        {/* Floating decorative shapes */}
        <motion.div
          aria-hidden="true"
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  y: [-10, 10, -10],
                  rotate: [12, 16, 12],
                }
          }
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/3 left-[10%] w-16 h-16 bg-neo-blue border-4 border-black shadow-hard hidden lg:block rotate-12"
        />

        <motion.div
          aria-hidden="true"
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  y: [8, -8, 8],
                  scale: [1, 1.06, 1],
                }
          }
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-1/3 right-[10%] w-24 h-24 bg-neo-pink rounded-full border-4 border-black shadow-hard hidden lg:block"
        />

        <div
          aria-hidden="true"
          className="absolute top-20 right-20 text-9xl opacity-5 font-black select-none pointer-events-none"
        >
          CODE
        </div>

        <div className="relative z-10 text-center max-w-5xl w-full">
          {/* Status Badge */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16, rotate: 2 }}
            animate={{ opacity: 1, y: 0, rotate: 2 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="inline-block bg-neo-white border-2 border-black px-4 py-1 mb-6 shadow-hard rotate-2"
          >
            <span className="font-mono font-bold text-neo-green bg-black px-2 mr-2" aria-hidden="true">
              ●
            </span>
            <span className="font-mono font-bold text-xs sm:text-sm md:text-base">
              {visibleStatusText}
              {!prefersReducedMotion && typedLength < profile.statusText.length && (
                <span className="inline-block w-2 h-4 bg-black ml-1 align-middle animate-pulse" />
              )}
            </span>
          </motion.div>

          {/* Headline */}
          <h1 className="text-[12vw] sm:text-[13vw] md:text-[10vw] leading-[0.8] font-black uppercase tracking-tighter mb-6 mix-blend-darken">
            <span className="block overflow-hidden">
              {topWords.map((word, idx) => (
                <motion.span
                  key={word}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 48 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: prefersReducedMotion ? 0 : 0.1 + idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="inline-block mr-[0.22em] last:mr-0"
                >
                  {word}
                </motion.span>
              ))}
            </span>
            <span className="block overflow-hidden text-white text-stroke-black">
              {bottomWords.map((word, idx) => (
                <motion.span
                  key={word}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 48 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: prefersReducedMotion ? 0 : 0.28 + idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="inline-block"
                >
                  {word}
                </motion.span>
              ))}
            </span>
          </h1>

          {/* Yellow Tagline Box */}
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24, rotate: 1 }}
            animate={{ opacity: 1, y: 0, rotate: 1 }}
            transition={{ duration: 0.5, delay: prefersReducedMotion ? 0 : 0.36 }}
            className="font-mono text-base sm:text-lg md:text-2xl max-w-2xl mx-auto mb-10 bg-neo-yellow border-2 border-black p-4 shadow-hard rotate-1"
          >
            {profile.heroTagline} <br />
            <b>{profile.heroStack.join(' • ')}</b>
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: prefersReducedMotion ? 0 : 0.45 }}
            className="flex flex-col md:flex-row justify-center gap-6"
          >
            <NeoButton
              href="#projects"
              className="bg-black text-white border-2 border-black px-10 py-5 text-xl font-bold shadow-hard hover:bg-neo-green hover:text-black hover:shadow-none transition-colors cursor-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
            >
              VIEW DATABASE
            </NeoButton>
            <NeoButton
              onClick={() => setCvPreviewOpen(true)}
              className="bg-neo-white text-black border-2 border-black px-10 py-5 text-xl font-bold shadow-hard hover:bg-neo-pink hover:text-black hover:shadow-none transition-colors cursor-hover flex items-center justify-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
            >
              <i className="ri-download-line" aria-hidden="true" /> DOWNLOAD CV
            </NeoButton>
          </motion.div>
        </div>
      </section>

      <CvModal isOpen={cvPreviewOpen} onClose={() => setCvPreviewOpen(false)} />
    </>
  );
}
