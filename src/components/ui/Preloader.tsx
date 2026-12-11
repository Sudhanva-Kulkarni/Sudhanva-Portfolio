'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

const SESSION_KEY = 'sk_portfolio_booted';
let cachedNeedsIntro: boolean | null = null;

function emptySubscribe() {
  return () => {};
}

function getNeedsIntroSnapshot(): boolean {
  if (cachedNeedsIntro === null) {
    try {
      if (sessionStorage.getItem(SESSION_KEY)) {
        cachedNeedsIntro = false;
      } else {
        sessionStorage.setItem(SESSION_KEY, '1');
        cachedNeedsIntro = true;
      }
    } catch {
      cachedNeedsIntro = false;
    }
  }
  return cachedNeedsIntro;
}

/**
 * Brief neo-brutalist boot overlay shown once per browser session (< 1.1s),
 * skippable via button or Escape, and skipped automatically under reduced motion.
 */
export function Preloader() {
  const prefersReducedMotion = useReducedMotion();
  const needsIntro = useSyncExternalStore(
    emptySubscribe,
    getNeedsIntroSnapshot,
    () => false
  );
  const [dismissed, setDismissed] = useState(false);

  const visible = needsIntro && !prefersReducedMotion && !dismissed;

  useEffect(() => {
    if (!visible) return;

    const timer = window.setTimeout(() => {
      setDismissed(true);
    }, 950);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDismissed(true);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-label="Loading portfolio"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="fixed inset-0 z-[10000] bg-neo-black text-neo-white flex items-center justify-center p-4"
        >
          <div className="w-full max-w-md bg-neo-white text-neo-black border-4 border-black shadow-hard-xl p-6">
            <div className="flex items-center justify-between border-b-2 border-black pb-3 mb-4">
              <span className="font-mono font-bold text-xs tracking-widest uppercase">
                SYS_BOOT // PORTFOLIO.NEXT
              </span>
              <button
                type="button"
                onClick={() => setDismissed(true)}
                className="font-mono font-bold text-xs bg-neo-yellow border-2 border-black px-2 py-0.5 shadow-hard-sm hover:bg-neo-green transition-colors"
              >
                SKIP
              </button>
            </div>

            <div className="font-display font-black text-3xl uppercase tracking-tight mb-4">
              Sudhanva<span className="text-neo-blue">.</span>
            </div>

            <div className="w-full h-4 bg-white border-2 border-black overflow-hidden mb-2">
              <motion.div
                className="h-full bg-neo-green origin-left"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>

            <p className="font-mono text-xs text-gray-700">
              &gt; MOUNTING_MODULES... OK
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
