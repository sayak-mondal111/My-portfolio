import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, CheckCircle2, Layers, BookOpen } from 'lucide-react';

export function CaseStudyModal({ project, onClose }) {
  const [page, setPage] = useState(0);
  const [direction, setDirection] = useState(1);

  useEffect(() => {
    setPage(0);
  }, [project]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') nextPage();
      if (e.key === 'ArrowLeft') prevPage();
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

  const totalPages = 4;

  const nextPage = () => {
    if (page < totalPages - 1) {
      setDirection(1);
      setPage((p) => p + 1);
    }
  };

  const prevPage = () => {
    if (page > 0) {
      setDirection(-1);
      setPage((p) => p - 1);
    }
  };

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-study-title"
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#080B16]/85 backdrop-blur-md"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 16 }}
          transition={{ duration: 0.25 }}
          style={{ perspective: 1400 }}
          className="relative z-10 w-full max-w-2xl rounded-2xl border border-slate-400/20 bg-[#121A2B] p-6 sm:p-8 shadow-[0_28px_80px_rgba(0,0,0,0.75)]"
        >
          {/* Book Header */}
          <div className="flex items-start justify-between gap-4 border-b border-slate-400/15 pb-4">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#20D9E8]">
                <BookOpen className="w-3.5 h-3.5" />
                {project.industry} · Page {page + 1} of {totalPages}
              </span>
              <h3 id="case-study-title" className="mt-1.5 text-xl sm:text-2xl font-bold text-[#F5F7FF]">
                {project.name}
              </h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close case study"
              className="rounded-xl border border-slate-400/15 bg-white/5 p-2 text-[#94A3B8] hover:text-[#F5F7FF] hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Page-Turning Body */}
          <div className="relative min-h-[250px] py-6 overflow-hidden">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={page}
                custom={direction}
                initial={{ opacity: 0, rotateY: direction > 0 ? 35 : -35, x: direction > 0 ? 40 : -40 }}
                animate={{ opacity: 1, rotateY: 0, x: 0 }}
                exit={{ opacity: 0, rotateY: direction > 0 ? -35 : 35, x: direction > 0 ? -40 : 40 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformStyle: 'preserve-3d' }}
                className="space-y-4"
              >
                {page === 0 && (
                  <>
                    <h4 className="text-xs font-mono uppercase tracking-wider text-[#725CFF]">
                      Page 01 · Project Overview &amp; Context
                    </h4>
                    <p className="text-sm sm:text-base text-[#F5F7FF]/90 leading-relaxed">
                      {project.overview}
                    </p>
                    <p className="text-sm text-[#94A3B8] leading-relaxed">
                      {project.caseStudy.context}
                    </p>
                  </>
                )}

                {page === 1 && (
                  <div className="rounded-xl border border-[#725CFF]/30 bg-[#080B16]/70 p-5">
                    <h4 className="text-xs font-mono uppercase tracking-wider text-[#725CFF]">
                      Page 02 · My Contribution (Project Coordinator)
                    </h4>
                    <p className="mt-3 text-sm sm:text-base text-[#F5F7FF]/95 leading-relaxed">
                      {project.contribution}
                    </p>
                  </div>
                )}

                {page === 2 && (
                  <>
                    <h4 className="text-xs font-mono uppercase tracking-wider text-[#20D9E8]">
                      Page 03 · Coordination Scope &amp; Deliverables
                    </h4>
                    <ul className="space-y-3 pt-1">
                      {project.caseStudy.coordinationScope.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-sm text-[#F5F7FF]/90">
                          <CheckCircle2 className="w-4 h-4 text-[#20D9E8] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </>
                )}

                {page === 3 && (
                  <>
                    <h4 className="text-xs font-mono uppercase tracking-wider text-[#725CFF]">
                      Page 04 · Execution Focus &amp; Tech Stack
                    </h4>
                    <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed">
                      {project.caseStudy.executionFocus}
                    </p>
                    <div className="pt-2">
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
                  </>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Book Page Controls */}
          <div className="flex items-center justify-between border-t border-slate-400/15 pt-4">
            <button
              type="button"
              onClick={prevPage}
              disabled={page === 0}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-400/15 bg-[#080B16] px-4 py-2 text-xs font-semibold text-[#F5F7FF] disabled:opacity-35 hover:border-[#725CFF]/50 transition-all"
            >
              <ChevronLeft className="w-4 h-4" /> Previous Page
            </button>

            <div className="flex items-center gap-1.5">
              {Array.from({ length: totalPages }).map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    setDirection(idx > page ? 1 : -1);
                    setPage(idx);
                  }}
                  aria-label={`Go to page ${idx + 1}`}
                  className={`h-2 rounded-full transition-all ${
                    idx === page ? 'w-6 bg-[#20D9E8]' : 'w-2 bg-slate-500/40'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={nextPage}
              disabled={page === totalPages - 1}
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#725CFF] to-[#20D9E8] px-4 py-2 text-xs font-semibold text-white disabled:opacity-35 transition-all"
            >
              Next Page <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
