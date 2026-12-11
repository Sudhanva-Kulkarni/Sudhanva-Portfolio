'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { desktopNavLinks, mobileNavLinks } from '@/data/navigation';
import { profile } from '@/data/profile';

/**
 * Floating neo-brutalist navigation bar with desktop link pill and
 * Framer Motion AnimatePresence mobile slide-down menu.
 */
export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  return (
    <header className="fixed top-0 w-full z-50 px-4 py-4 pointer-events-none">
      <nav aria-label="Primary" className="max-w-7xl mx-auto pointer-events-auto">
        <div className="flex justify-between items-center">
          {/* Brand Logo */}
          <motion.a
            href="#top"
            whileHover={prefersReducedMotion ? undefined : { x: 4, y: 4 }}
            whileTap={prefersReducedMotion ? undefined : { x: 4, y: 4 }}
            transition={{ type: 'spring', stiffness: 500, damping: 30 }}
            className="bg-neo-white border-2 border-black px-4 py-1 text-2xl font-black shadow-hard hover:bg-neo-yellow hover:shadow-none transition-colors cursor-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
          >
            {profile.brandName}
          </motion.a>

          {/* Desktop Navigation Pill */}
          <div className="hidden md:flex gap-4 bg-white border-2 border-black p-2 shadow-hard">
            {desktopNavLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="px-3 py-1 font-mono font-bold text-sm hover:bg-black hover:text-white transition-colors cursor-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-menu"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden bg-white border-2 border-black px-3 py-2 shadow-hard hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
          >
            <div className="flex flex-col gap-1">
              <span
                className={`block w-5 h-0.5 bg-black transition-all ${
                  menuOpen ? 'rotate-45 translate-y-1.5' : ''
                }`}
              />
              <span
                className={`block w-5 h-0.5 bg-black transition-all ${
                  menuOpen ? 'opacity-0' : ''
                }`}
              />
              <span
                className={`block w-5 h-0.5 bg-black transition-all ${
                  menuOpen ? '-rotate-45 -translate-y-1.5' : ''
                }`}
              />
            </div>
          </button>
        </div>

        {/* Mobile Dropdown */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              id="mobile-nav-menu"
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="md:hidden mt-4 mx-auto max-w-7xl bg-white border-2 border-black shadow-hard p-4 flex flex-col gap-2"
            >
              {mobileNavLinks.map((item, idx) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  initial={prefersReducedMotion ? false : { opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: prefersReducedMotion ? 0 : idx * 0.04, duration: 0.2 }}
                  className={`px-3 py-2 font-mono font-bold text-sm transition-colors focus-visible:outline-2 focus-visible:outline-black ${
                    item.href === '#contact'
                      ? 'bg-neo-yellow border-2 border-black text-black hover:bg-neo-green'
                      : 'hover:bg-black hover:text-white'
                  }`}
                >
                  {item.label}
                </motion.a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
