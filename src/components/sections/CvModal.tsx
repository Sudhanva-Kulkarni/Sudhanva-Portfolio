'use client';

import { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { profile } from '@/data/profile';

interface CvModalProps {
  isOpen: boolean;
  onClose: () => void;
}

/**
 * Neo-brutalist PDF preview and download modal for the user's resume.
 */
export function CvModal({ isOpen, onClose }: CvModalProps) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cv-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
          className="fixed inset-0 z-[9998] flex items-center justify-center p-2 md:p-4 bg-black/85"
          onClick={onClose}
        >
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 12 }}
            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
            className="bg-neo-white border-4 border-black shadow-hard-xl w-full max-w-4xl flex flex-col relative h-[95vh]"
            onClick={(event) => event.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between px-3 md:px-6 py-3 md:py-4 border-b-4 border-black bg-neo-black shrink-0 flex-wrap gap-2">
              <div className="flex items-center gap-3">
                <div className="flex gap-2" aria-hidden="true">
                  <div className="h-3 w-3 bg-red-500 rounded-full border border-black" />
                  <div className="h-3 w-3 bg-yellow-500 rounded-full border border-black" />
                  <div className="h-3 w-3 bg-green-500 rounded-full border border-black" />
                </div>
                <span
                  id="cv-modal-title"
                  className="font-mono font-bold text-white text-xs md:text-sm ml-2 tracking-widest"
                >
                  RESUME.PDF
                </span>
              </div>
              <div className="flex items-center gap-2 md:gap-3">
                <a
                  href={profile.resumeUrl}
                  download={profile.resumeDownloadName}
                  className="flex items-center gap-1 md:gap-2 bg-neo-green text-black border-2 border-black px-2 md:px-4 py-1.5 md:py-2 font-mono font-bold text-xs md:text-sm shadow-hard-sm hover:bg-neo-yellow hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all cursor-hover"
                >
                  <i className="ri-download-line" aria-hidden="true" />
                  <span className="hidden sm:inline">DOWNLOAD</span>
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="flex items-center gap-1 md:gap-2 bg-neo-red text-white border-2 border-black px-2 md:px-4 py-1.5 md:py-2 font-mono font-bold text-xs md:text-sm shadow-hard-sm hover:bg-white hover:text-black hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all cursor-hover"
                >
                  <i className="ri-close-line" aria-hidden="true" />
                  <span className="hidden sm:inline">CLOSE</span>
                </button>
              </div>
            </div>

            {/* PDF Frame */}
            <div className="flex-1 overflow-hidden min-h-0 bg-white">
              <iframe
                src={profile.resumeUrl}
                title={`${profile.name} Resume PDF`}
                className="w-full h-full border-none"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
