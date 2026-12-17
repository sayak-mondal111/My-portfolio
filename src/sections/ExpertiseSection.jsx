import { useState } from 'react';
import { motion } from 'framer-motion';
import { SectionHeader } from '../components/SectionHeader';
import { skillCategories } from '../data/skills';

export function ExpertiseSection() {
  const [activeCategory, setActiveCategory] = useState('all');

  const visibleCategories =
    activeCategory === 'all'
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === activeCategory);

  return (
    <section id="expertise" className="py-24 px-4 sm:px-6 relative">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          label="Capabilities"
          title="Expertise & Operational Stack"
          subtitle="A balanced blend of project coordination, digital marketing operations, and technical fundamentals."
        />

        {/* Interactive Filter Tabs */}
        <div className="flex flex-wrap gap-2 mb-10">
          <button
            type="button"
            onClick={() => setActiveCategory('all')}
            className={`rounded-xl px-4 py-2 text-xs sm:text-sm font-medium transition-all ${
              activeCategory === 'all'
                ? 'bg-[#6366F1] text-white shadow-[0_0_20px_rgba(99,102,241,0.35)]'
                : 'border border-slate-400/15 bg-[#111827]/70 text-[#94A3B8] hover:text-[#F8FAFC]'
            }`}
          >
            All Categories
          </button>
          {skillCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              className={`rounded-xl px-4 py-2 text-xs sm:text-sm font-medium transition-all ${
                activeCategory === cat.id
                  ? 'bg-[#6366F1] text-white shadow-[0_0_20px_rgba(99,102,241,0.35)]'
                  : 'border border-slate-400/15 bg-[#111827]/70 text-[#94A3B8] hover:text-[#F8FAFC]'
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>

        {/* Skill Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {visibleCategories.map((category, idx) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -5 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="rounded-2xl border border-slate-400/15 bg-[#111827]/80 p-6 sm:p-7 hover:border-[#6366F1]/40 transition-all duration-300"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-xl font-bold text-[#F8FAFC]">
                  {category.title}
                </h3>
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: category.accent }}
                />
              </div>
              <p className="mt-2 text-sm text-[#94A3B8]">
                {category.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <motion.span
                    key={skill}
                    whileHover={{ scale: 1.06, y: -2 }}
                    transition={{ type: 'spring', stiffness: 350, damping: 20 }}
                    className="rounded-lg border border-slate-400/15 bg-[#0D1220] px-3 py-1.5 text-xs font-medium text-[#F8FAFC]/90 hover:border-[#06B6D4]/50 hover:text-[#06B6D4] transition-colors cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
