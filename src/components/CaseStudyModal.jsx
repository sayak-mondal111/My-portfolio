import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, CheckCircle2, Layers, BookOpen } from 'lucide-react';

export function CaseStudyModal({ project, onClose }) {
  const [spread, setSpread] = useState(0); // 0 = Pages 1-2, 1 = Pages 3-4
  const [direction, setDirection] = useState(1);

  useEffect(() => {
    setSpread(0);
  }, [project]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') nextSpread();
      if (e.key === 'ArrowLeft') prevSpread();
    };
    if (project) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  });

  if (!project) return null;

  const totalSpreads = 2;

  const nextSpread = () => {
    if (spread < totalSpreads - 1) {
      setDirection(1);
      setSpread((s) => s + 1);
    }
  };

  const prevSpread = () => {
    if (spread > 0) {
      setDirection(-1);
      setSpread((s) => s - 1);
    }
  };

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-study-title"
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#080B16]/90 backdrop-blur-md"
        />

        {/* Open Two-Page Book Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotateX: 12 }}
          animate={{ opacity: 1, scale: 1, rotateX: 0 }}
          exit={{ opacity: 0, scale: 0.9, rotateX: 12 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          style={{ perspective: 1800 }}
          className="relative z-10 w-full max-w-4xl"
        >
          {/* Close Button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close book"
            className="absolute -top-3 -right-3 z-30 rounded-full border border-slate-400/25 bg-[#121A2B] p-2.5 text-[#94A3B8] hover:text-[#F5F7FF] shadow-xl transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Book Cover Frame */}
          <div className="rounded-2xl border-2 border-[#725CFF]/35 bg-[#0B101D] p-2 sm:p-3 shadow-[0_30px_90px_rgba(0,0,0,0.85)]">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={spread}
                custom={direction}
                initial={{
                  opacity: 0,
                  rotateY: direction > 0 ? 25 : -25,
                }}
                animate={{
                  opacity: 1,
                  rotateY: 0,
                }}
                exit={{
                  opacity: 0,
                  rotateY: direction > 0 ? -25 : 25,
                }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformStyle: 'preserve-3d' }}
                className="grid grid-cols-1 md:grid-cols-2 rounded-xl overflow-hidden bg-[#121A2B] border border-slate-400/15 relative"
              >
                {/* Center Book Spine Shadow */}
                <div
                  aria-hidden="true"
                  className="hidden md:block pointer-events-none absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-8 bg-gradient-to-r from-black/45 via-black/10 to-black/45 z-20"
                />

                {/* LEFT PAGE */}
                <div className="p-6 sm:p-8 md:pr-10 min-h-[340px] flex flex-col justify-between border-b md:border-b-0 md:border-r border-slate-400/15 bg-gradient-to-br from-[#121A2B] to-[#0E1525]">
                  {spread === 0 ? (
                    <div>
                      <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#20D9E8]">
                        <BookOpen className="w-3.5 h-3.5" />
                        {project.industry}
                      </span>
                      <h3 id="case-study-title" className="mt-2 text-2xl sm:text-3xl font-bold text-[#F5F7FF]">
                        {project.name}
                      </h3>
                      <p className="mt-4 text-xs font-mono uppercase tracking-wider text-[#725CFF]">
                        Overview &amp; Context
                      </p>
                      <p className="mt-2 text-sm text-[#F5F7FF]/90 leading-relaxed">
                        {project.overview}
                      </p>
                      <p className="mt-3 text-sm text-[#94A3B8] leading-relaxed">
                        {project.caseStudy.context}
                      </p>
                    </div>
                  ) : (
                    <div>
                      <p className="text-xs font-mono uppercase tracking-wider text-[#20D9E8]">
                        Coordination Scope &amp; Deliverables
                      </p>
                      <ul className="mt-4 space-y-3.5">
                        {project.caseStudy.coordinationScope.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2.5 text-sm text-[#F5F7FF]/90 leading-relaxed">
                            <CheckCircle2 className="w-4 h-4 text-[#20D9E8] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="mt-6 pt-3 border-t border-slate-400/10 flex items-center justify-between text-[11px] font-mono text-[#94A3B8]/70">
                    <span>{project.name}</span>
                    <span>Page {spread * 2 + 1}</span>
                  </div>
                </div>

                {/* RIGHT PAGE */}
                <div className="p-6 sm:p-8 md:pl-10 min-h-[340px] flex flex-col justify-between bg-gradient-to-bl from-[#121A2B] to-[#0E1525]">
                  {spread === 0 ? (
                    <div>
                      <p className="text-xs font-mono uppercase tracking-wider text-[#725CFF]">
                        My Contribution (Project Coordinator)
                      </p>
                      <div className="mt-4 rounded-xl border border-[#725CFF]/30 bg-[#080B16]/70 p-5">
                        <p className="text-sm sm:text-base text-[#F5F7FF]/95 leading-relaxed">
                          {project.contribution}
                        </p>
                      </div>
                      <p className="mt-5 text-xs text-[#94A3B8]">
                        Turn to the next page to view coordination deliverables and the technology stack.
                      </p>
                    </div>
                  ) : (
                    <div>
                      <p className="text-xs font-mono uppercase tracking-wider text-[#725CFF]">
                        Execution Focus
                      </p>
                      <p className="mt-3 text-sm sm:text-base text-[#94A3B8] leading-relaxed">
                        {project.caseStudy.executionFocus}
                      </p>

                      <div className="mt-6">
                        <p className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#94A3B8] mb-3">
                          <Layers className="w-3.5 h-3.5 text-[#20D9E8]" />
                          <span>Technologies &amp; Platforms</span>
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {project.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-lg border border-slate-400/15 bg-[#080B16] px-3 py-1.5 text-xs font-medium text-[#F5F7FF]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="mt-6 pt-3 border-t border-slate-400/10 flex items-center justify-between text-[11px] font-mono text-[#94A3B8]/70">
                    <span>Sayak Mondal</span>
                    <span>Page {spread * 2 + 2}</span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Page Turn Controls */}
            <div className="mt-3 flex items-center justify-between px-2 py-1">
              <button
                type="button"
                onClick={prevSpread}
                disabled={spread === 0}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-400/15 bg-[#121A2B] px-4 py-2 text-xs font-semibold text-[#F5F7FF] disabled:opacity-35 hover:border-[#725CFF]/50 transition-all"
              >
                <ChevronLeft className="w-4 h-4" /> Flip Back
              </button>

              <span className="text-xs font-mono text-[#94A3B8]">
                Spread {spread + 1} / {totalSpreads}
              </span>

              <button
                type="button"
                onClick={nextSpread}
                disabled={spread === totalSpreads - 1}
                className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#725CFF] to-[#20D9E8] px-4 py-2 text-xs font-semibold text-white disabled:opacity-35 transition-all"
              >
                Turn Page <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
