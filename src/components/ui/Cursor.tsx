'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import { motion, useMotionValue, useReducedMotion } from 'framer-motion';

const INTERACTIVE_SELECTOR = '.cursor-hover, a, button, input, textarea, [role="button"]';
const MEDIA_QUERY = '(pointer: fine) and (min-width: 1024px)';

function subscribeMediaQuery(callback: () => void) {
  const mediaQuery = window.matchMedia(MEDIA_QUERY);
  mediaQuery.addEventListener('change', callback);
  return () => mediaQuery.removeEventListener('change', callback);
}

function getMediaQuerySnapshot() {
  return window.matchMedia(MEDIA_QUERY).matches;
}

/**
 * Desktop fine-pointer custom neo-brutalist cursor powered by Framer Motion values.
 * Tracks the pointer 1:1 via GPU transform (zero spring lag) with a crisp 0.2s hover expand.
 * Disabled automatically on touch devices, small screens, and when prefers-reduced-motion is set.
 */
export function Cursor() {
  const prefersReducedMotion = useReducedMotion();
  const isDesktopPointer = useSyncExternalStore(
    subscribeMediaQuery,
    getMediaQuerySnapshot,
    () => false
  );
  const enabled = isDesktopPointer && !prefersReducedMotion;

  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  useEffect(() => {
    document.body.classList.toggle('custom-cursor-active', enabled);
    if (!enabled) return;

    const handlePointerMove = (event: PointerEvent) => {
      cursorX.set(event.clientX);
      cursorY.set(event.clientY);
      setVisible((prev) => (prev ? prev : true));
    };

    const handlePointerOver = (event: PointerEvent) => {
      const target = event.target as HTMLElement | null;
      setHovered(Boolean(target?.closest(INTERACTIVE_SELECTOR)));
    };

    const handlePointerLeave = () => {
      setVisible(false);
    };

    document.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('pointerover', handlePointerOver, { passive: true });
    document.documentElement.addEventListener('mouseleave', handlePointerLeave);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      document.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('pointerover', handlePointerOver);
      document.documentElement.removeEventListener('mouseleave', handlePointerLeave);
    };
  }, [enabled, cursorX, cursorY]);

  if (!enabled || !visible) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 z-[9999] pointer-events-none hidden lg:block rounded-full will-change-transform"
      style={{
        x: cursorX,
        y: cursorY,
        translateX: '-50%',
        translateY: '-50%',
        width: 60,
        height: 60,
        mixBlendMode: hovered ? 'normal' : 'difference',
        border: hovered ? '2px solid #000000' : '0px solid transparent',
      }}
      initial={false}
      animate={{
        scale: hovered ? 1 : 0.4,
        backgroundColor: hovered ? '#FBFF48' : '#FFFFFF',
      }}
      transition={{
        duration: 0.2,
        ease: [0.25, 1, 0.5, 1],
      }}
    />
  );
}
