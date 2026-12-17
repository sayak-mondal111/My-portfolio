import { motion } from 'framer-motion';
import { Compass } from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { learningRoadmap } from '../data/learning';

export function LearningSection() {
  return (
    <section id="learning" className="py-24 px-4 sm:px-6 bg-[#0D1220]/50 relative">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          label="Career Growth"
          title="Always Learning. Always Improving."
          subtitle="Areas I am actively studying and practicing to grow toward Technical Project Management."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {learningRoadmap.map((item, idx) => (
            <motion.div
              key={item.topic}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -5, scale: 1.01 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="rounded-2xl border border-slate-400/15 bg-[#111827]/80 p-6 hover:border-[#06B6D4]/45 transition-all duration-300"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full border border-slate-400/15 bg-[#0D1220] px-2.5 py-1 text-[11px] font-mono text-[#A78BFA]">
                  {item.category}
                </span>
                <Compass className="w-4 h-4 text-[#06B6D4]/70" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-[#F8FAFC]">
                {item.topic}
              </h3>
              <p className="mt-2 text-sm text-[#94A3B8] leading-relaxed">
                {item.focus}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
