import { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen } from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { CaseStudyModal } from '../components/CaseStudyModal';
import {
  projectsData,
  projectCategories,
} from '../data/projects';

export function ProjectsSection({ customProjects = [] }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeProject, setActiveProject] = useState(null);

  const normalizedCustom = (customProjects || []).map((p) => ({
    id: p.id || `custom-${p.name}`,
    name: p.name || 'Untitled Project',
    industry: p.industry || 'Digital',
    category: p.category || 'Other',
    overview: p.overview || 'Digital project coordination and structured execution.',
    contribution:
      p.contribution ||
      'Coordinated project milestones, stakeholder communication, and cross-team delivery.',
    technologies: p.technologies || ['WordPress', 'SEO', 'Project Coordination'],
    accentGradient: p.accentGradient || 'from-indigo-500/20 via-cyan-500/10 to-transparent',
    caseStudy: p.caseStudy || {
      context: p.overview || 'Digital project coordination and delivery.',
      coordinationScope: [
        'Structured requirement gathering and task breakdown.',
        'Coordinated cross-functional team handoffs and timelines.',
        'Maintained client communication and quality checks.',
      ],
      executionFocus: 'Delivered structured coordination from kickoff to launch.',
    },
  }));

  const allProjects = [...normalizedCustom, ...projectsData];

  const filteredProjects =
    selectedCategory === 'All'
      ? allProjects
      : allProjects.filter((p) => p.category === selectedCategory);

  // Split into shelves of 4 books each
  const shelves = [];
  for (let i = 0; i < filteredProjects.length; i += 4) {
    shelves.push(filteredProjects.slice(i, i + 4));
  }

  return (
    <section id="projects" className="py-24 px-4 sm:px-6 relative">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          label="Portfolio Archive"
          title="Selected Projects & Contributions"
          subtitle="Each project is archived as a volume—click any book on the shelf to open and flip through its case study pages."
        />

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2 mb-12">
          {projectCategories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`rounded-xl px-4 py-2 text-xs sm:text-sm font-medium transition-all ${
                selectedCategory === category
                  ? 'bg-gradient-to-r from-[#725CFF] to-[#20D9E8] text-white shadow-[0_0_20px_rgba(114,92,255,0.3)]'
                  : 'border border-slate-400/15 bg-[#121A2B]/70 text-[#94A3B8] hover:text-[#F5F7FF]'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* 3D Bookshelves */}
        <div className="space-y-14">
          {shelves.map((shelf, shelfIdx) => (
            <div key={shelfIdx} className="relative">
              <div
                className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8 px-4 sm:px-8 pb-4"
                style={{ perspective: 1200 }}
              >
                {shelf.map((project, idx) => {
                  const volNum = String(shelfIdx * 4 + idx + 1).padStart(2, '0');
                  return (
                    <motion.button
                      key={project.id}
                      type="button"
                      onClick={() => setActiveProject(project)}
                      initial={{ opacity: 0, y: 24 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      whileHover={{
                        y: -12,
                        rotateY: -12,
                        scale: 1.03,
                      }}
                      viewport={{ once: true, margin: '-40px' }}
                      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                      style={{ transformStyle: 'preserve-3d' }}
                      className="group relative text-left focus:outline-none"
                    >
                      {/* 3D Book Cover */}
                      <div className="relative aspect-[3/4.2] w-full rounded-r-xl rounded-l-sm border border-slate-400/25 bg-gradient-to-br from-[#121A2B] via-[#0D1322] to-[#080B16] p-4 sm:p-5 flex flex-col justify-between shadow-[10px_14px_28px_rgba(0,0,0,0.65)] overflow-hidden">
                        {/* Book Spine */}
                        <div
                          aria-hidden="true"
                          className="absolute left-0 top-0 bottom-0 w-3 bg-gradient-to-r from-[#725CFF]/60 via-[#725CFF]/25 to-transparent border-r border-white/10"
                        />
                        {/* Subtle Cover Glow */}
                        <div
                          aria-hidden="true"
                          className={`absolute inset-0 bg-gradient-to-br ${project.accentGradient} opacity-60 group-hover:opacity-100 transition-opacity`}
                        />

                        <div className="relative z-10 pl-2">
                          <span className="text-[10px] font-mono uppercase tracking-widest text-[#20D9E8]">
                            VOL. {volNum}
                          </span>
                          <h3 className="mt-2 text-sm sm:text-base font-bold text-[#F5F7FF] leading-snug line-clamp-3">
                            {project.name}
                          </h3>
                        </div>

                        <div className="relative z-10 pl-2 space-y-2">
                          <span className="inline-block rounded-md border border-slate-400/20 bg-[#080B16]/75 px-2 py-0.5 text-[10px] font-mono text-[#94A3B8]">
                            {project.industry}
                          </span>
                          <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#725CFF] group-hover:text-[#20D9E8] transition-colors">
                            <BookOpen className="w-3.5 h-3.5" />
                            <span>Open Book</span>
                          </div>
                        </div>
                      </div>
                    </motion.button>
                  );
                })}
              </div>

              {/* Sleek Shelf Ledge */}
              <div
                aria-hidden="true"
                className="h-3.5 w-full rounded-full bg-gradient-to-r from-[#121A2B] via-[#1E293B] to-[#121A2B] border-t border-slate-400/20 shadow-[0_12px_30px_rgba(0,0,0,0.8)]"
              />
            </div>
          ))}
        </div>
      </div>

      <CaseStudyModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}
