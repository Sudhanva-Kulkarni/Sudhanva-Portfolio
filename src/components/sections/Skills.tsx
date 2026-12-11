'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { skillGroups, totalSkillCount, type SkillAccent } from '@/data/skills';

const accentBadgeClass: Record<SkillAccent, string> = {
  yellow: 'bg-neo-yellow text-black',
  green: 'bg-neo-green text-black',
  blue: 'bg-neo-blue text-white',
  pink: 'bg-neo-pink text-black',
  purple: 'bg-neo-purple text-white',
  orange: 'bg-neo-orange text-black',
};

/**
 * Dark-mode TECH_STACK section organized into the exact 5 resume categories:
 * Languages, Frameworks & Libraries, Databases & APIs, Testing & Tools, and Concepts.
 */
export function Skills() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="skills"
      className="py-20 bg-neo-black text-neo-white border-y-4 border-black relative overflow-hidden"
    >
      {/* Subtle Grid Pattern */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(#333 1px, transparent 1px), linear-gradient(90deg, #333 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      <div className="max-w-[1400px] mx-auto px-4 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 border-b-4 border-white pb-4">
          <h2 className="text-5xl sm:text-6xl md:text-8xl font-black uppercase text-white tracking-tighter">
            TECH<span className="text-neo-green">_STACK</span>
          </h2>
          <span className="font-mono text-xs md:text-sm text-gray-300 mt-2 md:mt-0">
            [{skillGroups.length}_CATEGORIES {'//'} {totalSkillCount}_SKILLS]
          </span>
        </div>

        <div className="space-y-10">
          {skillGroups.map((group, groupIndex) => (
            <motion.div
              key={group.category}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.4,
                delay: prefersReducedMotion ? 0 : groupIndex * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {/* Category Header Bar */}
              <div className="flex items-center justify-between border-2 border-white/20 border-b-0 bg-white/5 px-4 py-2.5">
                <div className="flex items-center gap-3">
                  <span
                    className={`font-mono font-black text-xs px-2 py-0.5 border border-black ${accentBadgeClass[group.accent]}`}
                  >
                    {group.code}
                  </span>
                  <h3 className="font-mono font-bold text-sm sm:text-base uppercase tracking-wider text-white">
                    {group.category}
                  </h3>
                </div>
                <span className="font-mono text-xs text-gray-400">
                  [{String(group.items.length).padStart(2, '0')}]
                </span>
              </div>

              {/* Category Skill Cells */}
              <motion.div
                initial={prefersReducedMotion ? false : 'hidden'}
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                variants={{
                  hidden: {},
                  visible: {
                    transition: {
                      staggerChildren: prefersReducedMotion ? 0 : 0.03,
                    },
                  },
                }}
                className={`grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 ${group.desktopColsClass} border-t-2 border-l-2 border-white/20`}
              >
                {group.items.map((skill) => (
                  <motion.div
                    key={`${group.category}-${skill.name}`}
                    variants={
                      prefersReducedMotion
                        ? undefined
                        : {
                            hidden: { opacity: 0, y: 10 },
                            visible: {
                              opacity: 1,
                              y: 0,
                              transition: { duration: 0.25, ease: 'easeOut' },
                            },
                          }
                    }
                    className={`group min-h-24 border-r-2 border-b-2 border-white/20 bg-neo-black ${skill.hoverClass} transition-colors duration-100 hover:z-10 relative cursor-hover flex flex-col items-center justify-center p-3 text-center`}
                  >
                    <div className="text-neo-green group-hover:text-black font-mono text-[11px] mb-1 opacity-80">
                      &gt;_ {skill.label}
                    </div>
                    <div className="text-white group-hover:text-black font-black font-display text-sm sm:text-base uppercase leading-snug break-words">
                      {skill.name}
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
