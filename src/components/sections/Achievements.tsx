'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { achievements, type AchievementAccent } from '@/data/achievements';

const accentClassMap: Record<
  AchievementAccent,
  {
    bar: string;
    label: string;
    icon: string;
    borderHover: string;
  }
> = {
  green: {
    bar: 'bg-neo-green',
    label: 'text-neo-green',
    icon: 'text-neo-green',
    borderHover: 'hover:border-neo-green/60',
  },
  yellow: {
    bar: 'bg-neo-yellow',
    label: 'text-neo-yellow',
    icon: 'text-neo-yellow',
    borderHover: 'hover:border-neo-yellow/60',
  },
  blue: {
    bar: 'bg-neo-blue',
    label: 'text-neo-blue',
    icon: 'text-neo-blue',
    borderHover: 'hover:border-neo-blue/60',
  },
  pink: {
    bar: 'bg-neo-pink',
    label: 'text-neo-pink',
    icon: 'text-neo-pink',
    borderHover: 'hover:border-neo-pink/60',
  },
};

/**
 * Terminal-themed ACHIEVEMENTS.txt section displaying hackathons, competitive
 * programming rankings, and club leadership from the resume.
 */
export function Achievements() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="achievements"
      className="py-24 bg-neo-black border-t-4 border-black overflow-hidden relative"
    >
      <div className="max-w-7xl mx-auto px-4">
        {/* Terminal Header Bar */}
        <div className="flex items-center gap-2 mb-16 bg-white/5 border-2 border-white/10 p-4 shadow-hard">
          <div className="flex gap-2" aria-hidden="true">
            <div className="h-3 w-3 bg-red-500 rounded-full border border-black" />
            <div className="h-3 w-3 bg-yellow-500 rounded-full border border-black" />
            <div className="h-3 w-3 bg-green-500 rounded-full border border-black" />
          </div>
          <h2 className="font-mono text-white text-lg sm:text-xl font-bold ml-4 tracking-tighter">
            ACHIEVEMENTS.txt
          </h2>
          <div className="ml-auto sm:ml-8 px-2 py-0.5 bg-neo-blue text-black text-[10px] font-black uppercase">
            UNLOCKED
          </div>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 px-0 sm:px-4">
          {achievements.map((achievement, idx) => {
            const styles = accentClassMap[achievement.accent];

            return (
              <motion.div
                key={achievement.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                whileHover={prefersReducedMotion ? undefined : { y: -6 }}
                transition={{
                  duration: 0.45,
                  delay: prefersReducedMotion ? 0 : idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`bg-neo-black border-4 border-white/10 p-8 shadow-hard ${styles.borderHover} transition-colors relative overflow-hidden text-left`}
              >
                <div className={`absolute top-0 left-0 w-full h-1 ${styles.bar}`} />
                <div
                  className={`font-mono ${styles.label} text-xs font-bold tracking-widest uppercase mb-4`}
                >
                  ACHIEVEMENT_{achievement.id}.log
                </div>
                <div className={`text-4xl ${styles.icon} mb-4`}>
                  <i className={achievement.iconClass} aria-hidden="true" />
                </div>
                <h3 className="font-black text-2xl text-white mb-3">
                  {achievement.title}
                </h3>
                <p className="font-mono text-gray-300 text-sm leading-relaxed">
                  {achievement.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
