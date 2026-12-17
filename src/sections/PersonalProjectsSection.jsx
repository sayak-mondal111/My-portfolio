import { motion } from 'framer-motion';
import { Mail, LayoutDashboard, Database, CheckCircle2 } from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { personalProjectsData } from '../data/personalProjects';

export function PersonalProjectsSection() {
  return (
    <section className="py-24 px-4 sm:px-6 bg-[#0D1220]/50 relative">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          label="Technical Exploration"
          title="Building Beyond My Day-to-Day Role."
          subtitle="Personal initiatives exploring how APIs, databases, and clean interfaces can solve real project coordination challenges."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {personalProjectsData.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="rounded-2xl border border-slate-400/15 bg-[#111827]/85 p-6 sm:p-8 flex flex-col justify-between hover:border-[#6366F1]/45 transition-all"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-mono font-medium ${
                      item.status === 'In Progress'
                        ? 'border border-[#06B6D4]/30 bg-[#06B6D4]/10 text-[#06B6D4]'
                        : 'border border-[#A78BFA]/30 bg-[#A78BFA]/10 text-[#A78BFA]'
                    }`}
                  >
                    {item.status}
                  </span>
                  {item.mockupType === 'gmail-dashboard' ? (
                    <Mail className="w-5 h-5 text-[#A78BFA]" />
                  ) : (
                    <LayoutDashboard className="w-5 h-5 text-[#06B6D4]" />
                  )}
                </div>

                <h3 className="mt-4 text-2xl font-bold text-[#F8FAFC]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-[#94A3B8] leading-relaxed">
                  {item.summary}
                </p>

                {/* Clean Dashboard Preview Mockup */}
                <div className="mt-6 rounded-xl border border-slate-400/15 bg-[#080B14] p-4">
                  <div className="flex items-center justify-between border-b border-slate-400/10 pb-2.5 mb-3">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
                      <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
                      <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
                    </div>
                    <span className="text-[11px] font-mono text-[#94A3B8]/70">
                      {item.mockupType === 'gmail-dashboard'
                        ? 'gmail-sync-preview'
                        : 'pm-ops-preview'}
                    </span>
                  </div>

                  {item.mockupType === 'gmail-dashboard' ? (
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between rounded-lg bg-[#111827] px-3 py-2 text-xs">
                        <span className="text-[#F8FAFC]">Client Feedback Thread</span>
                        <span className="text-[#06B6D4] font-mono">Synced</span>
                      </div>
                      <div className="flex items-center justify-between rounded-lg bg-[#111827] px-3 py-2 text-xs">
                        <span className="text-[#94A3B8]">Extracted Action Items</span>
                        <span className="flex items-center gap-1 text-[#A78BFA] font-mono">
                          <Database className="w-3 h-3" /> Supabase
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between rounded-lg bg-[#111827] px-3 py-2 text-xs">
                        <span className="text-[#F8FAFC]">Active Milestones</span>
                        <span className="text-[#06B6D4] font-mono">On Track</span>
                      </div>
                      <div className="flex items-center justify-between rounded-lg bg-[#111827] px-3 py-2 text-xs">
                        <span className="text-[#94A3B8]">Task Status Overview</span>
                        <span className="text-[#A78BFA] font-mono">Decision View</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Highlights */}
                <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {item.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-center gap-2 text-xs text-[#94A3B8]"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#6366F1] shrink-0" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-400/10 flex flex-wrap gap-2">
                {item.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-slate-400/15 bg-[#0D1220] px-2.5 py-1 text-[11px] font-medium text-[#F8FAFC]/80"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
