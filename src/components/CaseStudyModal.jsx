import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, Layers } from 'lucide-react';

export function CaseStudyModal({ project, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#080B14]/80 backdrop-blur-md"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.25 }}
            className="relative z-10 w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl border border-slate-400/20 bg-[#111827] p-6 sm:p-8 shadow-[0_24px_80px_rgba(0,0,0,0.65)]"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="inline-block rounded-full border border-[#06B6D4]/30 bg-[#06B6D4]/10 px-3 py-1 text-xs font-mono text-[#06B6D4]">
                  {project.industry}
                </span>
                <h3
                  id="case-study-title"
                  className="mt-3 text-2xl sm:text-3xl font-bold text-[#F8FAFC]"
                >
                  {project.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="rounded-xl border border-slate-400/15 bg-white/5 p-2 text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-6 space-y-6">
              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-[#A78BFA]">
                  Project Context
                </h4>
                <p className="mt-2 text-sm sm:text-base text-[#94A3B8] leading-relaxed">
                  {project.caseStudy.context}
                </p>
              </div>

              <div className="rounded-xl border border-[#6366F1]/25 bg-[#6366F1]/5 p-5">
                <h4 className="text-xs font-mono uppercase tracking-wider text-[#6366F1]">
                  My Contribution (Project Coordinator)
                </h4>
                <p className="mt-2 text-sm text-[#F8FAFC]/90 leading-relaxed">
                  {project.contribution}
                </p>
                <ul className="mt-4 space-y-2.5">
                  {project.caseStudy.coordinationScope.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-[#94A3B8]">
                      <CheckCircle2 className="w-4 h-4 text-[#06B6D4] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-[#A78BFA]">
                  Execution Focus
                </h4>
                <p className="mt-2 text-sm sm:text-base text-[#94A3B8] leading-relaxed">
                  {project.caseStudy.executionFocus}
                </p>
              </div>

              <div>
                <h4 className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#94A3B8]">
                  <Layers className="w-3.5 h-3.5 text-[#06B6D4]" />
                  <span>Technologies &amp; Platforms Involved</span>
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-slate-400/15 bg-[#0D1220] px-3 py-1.5 text-xs font-medium text-[#F8FAFC]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
