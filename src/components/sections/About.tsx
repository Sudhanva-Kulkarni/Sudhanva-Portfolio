'use client';

import { useEffect, useRef, useState } from 'react';
import { animate, useInView, useReducedMotion } from 'framer-motion';
import { Reveal } from '@/components/ui/Reveal';
import { profile, type ProfileStat } from '@/data/profile';

function AnimatedStat({ stat }: { stat: ProfileStat }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const prefersReducedMotion = useReducedMotion();
  const [animatedValue, setAnimatedValue] = useState<string | null>(null);

  useEffect(() => {
    if (!inView || prefersReducedMotion) {
      return;
    }

    const controls = animate(0, stat.value, {
      duration: 1.1,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        setAnimatedValue(latest.toFixed(stat.decimals));
      },
    });

    return () => controls.stop();
  }, [inView, prefersReducedMotion, stat.decimals, stat.value]);

  const displayValue = prefersReducedMotion
    ? stat.value.toFixed(stat.decimals)
    : (animatedValue ?? stat.value.toFixed(stat.decimals));

  return (
    <div
      ref={ref}
      className="bg-neo-white border-2 border-black px-4 py-2 shadow-hard-sm"
    >
      <div className="font-mono text-[10px] font-bold uppercase text-gray-600">
        {stat.label}
      </div>
      <div className="font-display font-black text-2xl text-neo-black">
        {stat.prefix ?? ''}
        {displayValue}
        {stat.suffix ?? ''}
      </div>
    </div>
  );
}

/**
 * About section featuring the neo-brutalist SK terminal avatar, resume summary,
 * animated stat counters, and availability badges.
 */
export function About() {
  return (
    <section id="about" className="px-4 my-12">
      <div className="py-16 md:py-24 px-6 md:px-10 max-w-7xl mx-auto border-4 border-black bg-white shadow-hard-lg">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
          {/* Neo-Brutalist SK Avatar */}
          <Reveal className="md:col-span-4">
            <div className="aspect-square bg-neo-black border-4 border-black relative shadow-hard overflow-hidden group flex flex-col justify-between p-6">
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-20 pointer-events-none"
                style={{
                  backgroundImage:
                    'linear-gradient(#333 1px, transparent 1px), linear-gradient(90deg, #333 1px, transparent 1px)',
                  backgroundSize: '28px 28px',
                }}
              />

              <div className="relative z-10 flex items-center justify-between">
                <span className="bg-neo-red text-white px-2 py-0.5 font-mono text-xs font-bold border border-black">
                  AVATAR.SYS
                </span>
                <span className="font-mono text-xs text-neo-green font-bold">
                  ● VERIFIED
                </span>
              </div>

              <div className="relative z-10 flex items-center justify-center my-auto">
                <div className="w-36 h-36 sm:w-44 sm:h-44 bg-neo-yellow border-4 border-black shadow-hard flex items-center justify-center transition-transform duration-300 group-hover:-translate-x-1 group-hover:-translate-y-1">
                  <span className="font-display font-black text-6xl sm:text-7xl tracking-tighter text-neo-black select-none">
                    {profile.initials}
                  </span>
                </div>
              </div>

              <div className="relative z-10 flex items-center justify-between border-t-2 border-white/20 pt-3 font-mono text-xs text-neo-white">
                <span>KLE TECH // CSE</span>
                <span className="text-neo-yellow font-bold">2024–2028</span>
              </div>
            </div>
          </Reveal>

          {/* Bio & Stats */}
          <Reveal className="md:col-span-8 flex flex-col justify-center" delay={0.08}>
            <h2 className="text-5xl md:text-6xl font-black uppercase mb-6">
              Who am I?
            </h2>
            <p className="font-mono text-lg md:text-xl leading-relaxed mb-6">
              I am{' '}
              <span className="bg-neo-yellow px-1 border border-black font-bold">
                {profile.name}
              </span>
              . {profile.summary}
            </p>
            <div className="font-mono text-base md:text-lg mb-8 text-gray-700 border-l-4 border-neo-purple pl-4 space-y-1">
              {profile.aboutHighlights.map((line) => (
                <p key={line}>&gt; {line}</p>
              ))}
            </div>

            {/* Resume Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8">
              {profile.stats.map((stat) => (
                <AnimatedStat key={stat.label} stat={stat} />
              ))}
            </div>

            <div className="flex gap-4 flex-wrap">
              <div className="bg-neo-black text-white px-4 py-2 font-mono text-sm border-2 border-black">
                {profile.locationBadge}
              </div>
              <div className="bg-neo-green text-black px-4 py-2 font-mono text-sm font-bold border-2 border-black">
                ● {profile.availabilityBadge}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
