import { motion } from 'framer-motion';
import { FileText, ListChecks, BarChart3, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { playbookArtifacts } from '../data/playbook';

const iconMap = {
  'requirement-briefs': FileText,
  'task-trackers': ListChecks,
  'status-reports': BarChart3,
  'qa-checklists': ShieldCheck,
};

export function OperationalPlaybookSection() {
  return (
    <section id="playbook" className="py-24 px-4 sm:px-6 bg-[#0D1220]/50 relative">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          label="Operational Playbook"
          title="Artifacts I Deliver."
          subtitle="The practical documentation, tracking systems, and quality checks I use to keep digital projects structured from kickoff to launch."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {playbookArtifacts.map((artifact, idx) => {
            const Icon = iconMap[artifact.id] || FileText;
            return (
              <motion.div
                key={artifact.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -5 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="group card-premium rounded-2xl p-6 sm:p-7"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-full border border-[#6366F1]/30 bg-[#6366F1]/10 px-3 py-1 text-xs font-mono text-[#A78BFA]">
                    {artifact.tag}
                  </span>
                  <div className="rounded-xl border border-slate-400/15 bg-[#0D1220] p-2.5 text-[#06B6D4] group-hover:border-[#06B6D4]/40 transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                </div>

                <h3 className="mt-4 text-xl font-bold text-[#F8FAFC]">
                  {artifact.title}
                </h3>
                <p className="mt-2 text-sm text-[#94A3B8] leading-relaxed">
                  {artifact.description}
                </p>

                <ul className="mt-5 space-y-2 border-t border-slate-400/10 pt-4">
                  {artifact.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-xs sm:text-sm text-[#F8FAFC]/85"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#06B6D4] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
