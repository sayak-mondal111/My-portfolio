import { motion } from 'framer-motion';
import { Compass, Cpu, BookOpen } from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';

const aboutCards = [
  {
    number: '01',
    title: 'Project Coordination',
    description:
      'Aligning clients, designers, developers, and marketers around clear requirements, realistic timelines, and accountable delivery.',
    icon: Compass,
  },
  {
    number: '02',
    title: 'Technical Understanding',
    description:
      'Grounded in WordPress, HTML/CSS/JS, PHP, APIs, and Supabase—allowing me to translate business needs into actionable technical tasks.',
    icon: Cpu,
  },
  {
    number: '03',
    title: 'Continuous Learning',
    description:
      'Actively expanding my capabilities in Agile, Scrum, Jira, PMO operations, and technical project management.',
    icon: BookOpen,
  },
];

export function AboutSection({ data }) {
  return (
    <section id="about" className="py-24 px-4 sm:px-6 bg-[#0D1220]/50 relative">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column */}
          <div className="lg:col-span-5">
            <SectionHeader
              label="About Me"
              title={data?.heading || 'Beyond Managing Tasks. Building Better Execution.'}
            />
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="space-y-4 text-[#94A3B8] text-base leading-relaxed"
            >
              <div
                className="[&_b]:text-[#F5F7FF] [&_strong]:text-[#F5F7FF] [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5"
                dangerouslySetInnerHTML={{
                  __html:
                    data?.paragraph1 ||
                    'As a Project Coordinator at Digital Piloto, I sit at the intersection of client expectations, creative execution, and technical implementation.',
                }}
              />
              <div
                className="[&_b]:text-[#F5F7FF] [&_strong]:text-[#F5F7FF] [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5"
                dangerouslySetInnerHTML={{
                  __html:
                    data?.paragraph2 ||
                    'Great digital work rarely fails because of a lack of talent—it stalls when communication breaks down or scope becomes unclear. My focus is creating structure, clarity, and momentum so teams can do their best work and clients feel confident at every milestone.',
                }}
              />
            </motion.div>
          </div>

          {/* Right Column: Three Premium Cards */}
          <div className="lg:col-span-7 space-y-5">
            {aboutCards.map((card, idx) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={card.number}
                  initial={{ opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  whileHover={{ x: 6 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.45, delay: idx * 0.1 }}
                  className="group relative rounded-2xl border border-slate-400/15 bg-[#111827]/80 p-6 hover:border-[#6366F1]/45 transition-all duration-300"
                >
                  <div className="flex items-start gap-4">
                    <div className="rounded-xl border border-[#6366F1]/30 bg-[#6366F1]/10 p-3 text-[#A78BFA] group-hover:text-[#06B6D4] group-hover:border-[#06B6D4]/40 transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-mono text-[#06B6D4]">
                          {card.number}
                        </span>
                        <h3 className="text-lg font-bold text-[#F8FAFC]">
                          {card.title}
                        </h3>
                      </div>
                      <p className="mt-2 text-sm text-[#94A3B8] leading-relaxed">
                        {card.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
