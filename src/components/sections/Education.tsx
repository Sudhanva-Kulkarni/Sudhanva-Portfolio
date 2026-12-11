'use client';

import { useRef } from 'react';
import { motion, useReducedMotion, useScroll } from 'framer-motion';
import { educationEntries } from '@/data/education';

/**
 * Education timeline section with a scroll-drawn vertical line and
 * pop-in timeline dots.
 */
export function Education() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 85%', 'end 65%'],
  });

  return (
    <section id="education" className="py-24 px-4 max-w-7xl mx-auto">
      <h2 className="text-5xl md:text-8xl font-black uppercase mb-12 tracking-tighter text-center">
        Education<span className="text-neo-red">_Log</span>
      </h2>

      <div ref={timelineRef} className="relative ml-4 md:ml-10 space-y-12">
        {/* Scroll-drawn vertical timeline line */}
        <motion.div
          aria-hidden="true"
          className="absolute left-0 top-0 bottom-0 w-1 bg-black origin-top"
          style={{
            scaleY: prefersReducedMotion ? 1 : scrollYProgress,
          }}
        />

        {educationEntries.map((edu, idx) => (
          <motion.div
            key={edu.title}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.5,
              delay: prefersReducedMotion ? 0 : idx * 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative pl-8 md:pl-16"
          >
            {/* Timeline Node Dot */}
            <motion.div
              aria-hidden="true"
              initial={prefersReducedMotion ? false : { scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ type: 'spring', stiffness: 450, damping: 22 }}
              className={`absolute -left-2.5 top-2 w-6 h-6 ${edu.dotColorClass} border-4 border-black z-10`}
            />

            <div className="bg-white border-4 border-black p-6 shadow-hard hover:shadow-hard-xl transition-shadow">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3 border-b-2 border-dashed border-gray-300 pb-4 mb-4">
                <h3 className="text-2xl md:text-3xl font-black uppercase">
                  {edu.title}
                </h3>
                <span className="font-mono font-bold bg-neo-black text-white px-3 py-1 text-sm shrink-0">
                  {edu.period}
                </span>
              </div>
              <p
                className={`font-mono text-lg md:text-xl mb-3 text-neo-black font-bold underline decoration-4 underline-offset-4 ${edu.accentUnderlineClass}`}
              >
                @ {edu.institution}
              </p>
              <ul className="list-disc list-inside font-mono text-gray-700 space-y-1.5 text-sm md:text-base">
                {edu.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
