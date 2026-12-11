'use client';

import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface NeoButtonProps {
  children: ReactNode;
  className?: string;
  href?: string;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  target?: string;
  rel?: string;
  ariaLabel?: string;
  disabled?: boolean;
}

/**
 * Neo-brutalist interactive button/link with tactile spring press into its hard shadow.
 */
export function NeoButton({
  children,
  className = '',
  href,
  onClick,
  type = 'button',
  target,
  rel,
  ariaLabel,
  disabled = false,
}: NeoButtonProps) {
  const prefersReducedMotion = useReducedMotion();

  const motionProps = prefersReducedMotion
    ? {}
    : {
        whileHover: { x: 2, y: 2 },
        whileTap: { x: 4, y: 4 },
        transition: { type: 'spring' as const, stiffness: 500, damping: 30 },
      };

  if (href) {
    return (
      <motion.a
        href={href}
        target={target}
        rel={rel}
        aria-label={ariaLabel}
        className={className}
        {...motionProps}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      aria-label={ariaLabel}
      disabled={disabled}
      className={className}
      {...motionProps}
    >
      {children}
    </motion.button>
  );
}
