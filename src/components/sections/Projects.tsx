'use client';

import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { profile } from '@/data/profile';
import { projects } from '@/data/projects';

/**
 * Selected Works section displaying resume projects in the neo-brutalist
 * yellow showcase band with hover lift, image zoom, and sliding action arrows.
 */
export function Projects() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="projects"
      className="py-24 bg-neo-yellow border-t-4 border-black px-4 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <h2 className="text-5xl sm:text-6xl md:text-9xl font-black mb-16 uppercase tracking-tighter text-white drop-shadow-[4px_4px_0_rgba(0,0,0,1)] text-stroke-black">
          Selected Works
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          {projects.map((project, idx) => (
            <motion.article
              key={project.slug}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              whileHover={prefersReducedMotion ? undefined : { y: -6 }}
              transition={{
                duration: 0.5,
                delay: prefersReducedMotion ? 0 : idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`group bg-white border-4 border-black p-4 shadow-hard hover:shadow-hard-xl transition-shadow ${
                project.staggered ? 'mt-0 md:mt-20' : ''
              }`}
            >
              {/* Project Preview */}
              <div className="bg-black border-2 border-black aspect-video relative overflow-hidden mb-6">
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover object-top opacity-90 group-hover:opacity-100 group-hover:scale-[1.03] transition-all duration-500"
                />
              </div>

              <div className="flex justify-between items-start gap-4">
                <div className="min-w-0 flex-1">
                  <h3
                    className={`text-3xl sm:text-4xl font-black uppercase mb-2 ${project.hoverColorClass} transition-colors glitch-hover`}
                  >
                    {project.title}
                  </h3>
                  <p className="font-mono text-sm mb-3 text-gray-800 leading-relaxed">
                    {project.description}
                  </p>
                  <ul className="font-mono text-xs text-gray-600 space-y-1 mb-4 list-disc list-inside">
                    {project.highlights.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>

                  {/* Tech Tags */}
                  <div className="flex gap-2 font-mono text-xs font-bold flex-wrap mb-4">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="bg-neo-black text-white px-2 py-1"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Action Links */}
                  <div className="flex gap-3 font-mono text-xs font-bold flex-wrap">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 bg-white border-2 border-black px-3 py-1.5 shadow-hard-sm hover:bg-neo-black hover:text-white transition-colors cursor-hover focus-visible:outline-2 focus-visible:outline-black"
                    >
                      <i className="ri-github-fill" aria-hidden="true" /> GITHUB
                    </a>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 bg-white border-2 border-black px-3 py-1.5 shadow-hard-sm hover:bg-neo-green transition-colors cursor-hover focus-visible:outline-2 focus-visible:outline-black"
                    >
                      <i className="ri-external-link-line" aria-hidden="true" /> LIVE
                    </a>
                  </div>
                </div>

                {/* Corner Arrow Button */}
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${project.title} live site`}
                  className="group/arrow w-12 h-12 shrink-0 border-2 border-black bg-neo-green flex items-center justify-center hover:bg-black hover:text-white transition-colors cursor-hover shadow-hard-sm focus-visible:outline-2 focus-visible:outline-black"
                >
                  <i
                    className="ri-arrow-right-up-line text-2xl transition-transform duration-200 group-hover/arrow:translate-x-0.5 group-hover/arrow:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="text-center mt-24">
          <motion.a
            href={profile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={prefersReducedMotion ? undefined : { x: 4, y: 4 }}
            whileTap={prefersReducedMotion ? undefined : { x: 4, y: 4 }}
            transition={{ type: 'spring', stiffness: 500, damping: 30 }}
            className="inline-block bg-neo-black text-white px-8 sm:px-12 py-5 font-bold font-mono text-lg sm:text-xl hover:bg-neo-white hover:text-black border-4 border-black transition-colors shadow-hard hover:shadow-none cursor-hover focus-visible:outline-2 focus-visible:outline-black"
          >
            VIEW ALL REPOS ON GITHUB
          </motion.a>
        </div>
      </div>
    </section>
  );
}
