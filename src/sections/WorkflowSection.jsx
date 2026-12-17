import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionHeader } from '../components/SectionHeader';
import { workflowSteps } from '../data/workflow';

export function WorkflowSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStep = workflowSteps[activeIndex];

  return (
    <section id="workflow" className="py-24 px-4 sm:px-6 relative">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          label="Methodology"
          title="How I Approach Every Project."
          subtitle="A repeatable five-step execution framework—click or hover any stage to explore."
        />

        {/* Horizontal Interactive Stepper */}
        <div className="relative">
          {/* Connecting Line (Desktop) */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-7 left-10 right-10 h-[2px] bg-slate-400/15"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 relative z-10">
            {workflowSteps.map((step, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={step.number}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className={`text-left rounded-2xl border p-5 transition-all duration-300 ${
                    isActive
                      ? 'border-[#6366F1] bg-[#111827] shadow-[0_0_25px_rgba(99,102,241,0.2)]'
                      : 'border-slate-400/15 bg-[#111827]/60 hover:border-slate-400/35'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`inline-flex h-8 w-8 items-center justify-center rounded-full text-xs font-mono font-bold transition-colors ${
                        isActive
                          ? 'bg-gradient-to-r from-[#6366F1] to-[#06B6D4] text-white'
                          : 'bg-[#0D1220] text-[#94A3B8] border border-slate-400/20'
                      }`}
                    >
                      {step.number}
                    </span>
                  </div>
                  <h3 className="mt-4 text-base font-bold text-[#F8FAFC]">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#94A3B8] leading-relaxed">
                    {step.shortDesc}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Step Detail Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStep.number}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="mt-8 rounded-2xl border border-[#6366F1]/30 bg-[#111827]/90 p-6 sm:p-8"
          >
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5">
              <span className="text-xs font-mono uppercase tracking-wider text-[#06B6D4]">
                Stage {activeStep.number} · {activeStep.title}
              </span>
              <p className="text-sm sm:text-base text-[#F8FAFC]/90 leading-relaxed">
                {activeStep.detail}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
