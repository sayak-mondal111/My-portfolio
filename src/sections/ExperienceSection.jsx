import { motion } from 'framer-motion';
import { Briefcase, CheckCircle2 } from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { experienceData } from '../data/experience';

export function ExperienceSection() {
  return (
    <section id="experience" className="py-24 px-4 sm:px-6 bg-[#0D1220]/50 relative">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          label="Experience"
          title="Professional Journey"
          subtitle="Driving structured digital project execution and cross-functional team alignment."
        />

        <div className="relative pl-6 sm:pl-10 border-l border-[#6366F1]/30 space-y-12">
          {experienceData.map((exp, idx) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="relative"
            >
              {/* Glowing Timeline Indicator */}
              <span
                aria-hidden="true"
                className="absolute -left-[31px] sm:-left-[47px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#080B14] border-2 border-[#06B6D4] shadow-[0_0_14px_rgba(6,182,212,0.7)]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#06B6D4]" />
              </span>

              <div className="rounded-2xl border border-slate-400/15 bg-[#111827]/85 p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#06B6D4]">
                      <Briefcase className="w-3.5 h-3.5" />
                      <span>{exp.type}</span>
                    </div>
                    <h3 className="mt-2 text-2xl font-bold text-[#F8FAFC]">
                      {exp.role}
                    </h3>
                    <p className="text-base font-medium text-[#A78BFA]">
                      {exp.company}
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-sm sm:text-base text-[#94A3B8] leading-relaxed">
                  {exp.summary}
                </p>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {exp.responsibilities.map((item) => (
                    <div
                      key={item.title}
                      className="rounded-xl border border-slate-400/10 bg-[#0D1220]/70 p-4 hover:border-[#6366F1]/35 transition-colors"
                    >
                      <div className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#6366F1] shrink-0 mt-0.5" />
                        <div>
                          <h4 className="text-sm font-semibold text-[#F8FAFC]">
                            {item.title}
                          </h4>
                          <p className="mt-1 text-xs text-[#94A3B8] leading-relaxed">
                            {item.detail}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
