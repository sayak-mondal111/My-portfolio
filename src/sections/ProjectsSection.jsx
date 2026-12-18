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
    mediaUrl: p.mediaUrl || '',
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
                      <div className="relative aspect-[3/4.2] w-full rounded-r-xl rounded-l-sm border border-slate-400/30 bg-gradient-to-br from-[#162036] via-[#0E1525] to-[#080B16] p-4 sm:p-5 flex flex-col justify-between shadow-[12px_16px_32px_rgba(0,0,0,0.75)] overflow-hidden">
                        {/* Book Spine */}
                        <div
                          aria-hidden="true"
                          className="absolute left-0 top-0 bottom-0 w-3.5 bg-gradient-to-r from-[#725CFF]/70 via-[#725CFF]/25 to-transparent border-r border-white/15"
                        />
                        {/* Paper Pages Right Edge */}
                        <div
                          aria-hidden="true"
                          className="absolute right-0 top-1.5 bottom-1.5 w-1 bg-gradient-to-l from-slate-300/30 to-transparent"
                        />
                        {/* Subtle Cover Glow */}
                        <div
                          aria-hidden="true"
                          className={`absolute inset-0 bg-gradient-to-br ${project.accentGradient} opacity-70 group-hover:opacity-100 transition-opacity`}
                        />

                        {/* Top Foil Header */}
                        <div className="relative z-10 pl-2.5 border-b border-slate-400/15 pb-2.5">
                          <span className="text-[10px] font-mono uppercase tracking-widest text-[#20D9E8]">
                            VOL. {volNum}
                          </span>
                          <h3 className="mt-1 text-sm sm:text-base font-bold text-[#F5F7FF] leading-snug line-clamp-2">
                            {project.name}
                          </h3>
                        </div>

                        {/* Center Collector Emblem / Website Logo */}
                        <div className="relative z-10 pl-2.5 flex items-center justify-center my-auto">
                          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border border-[#725CFF]/40 bg-[#080B16]/75 flex items-center justify-center overflow-hidden shadow-[0_0_24px_rgba(114,92,255,0.2)] group-hover:border-[#20D9E8]/60 group-hover:scale-105 transition-all">
                            {project.mediaUrl ? (
                              <img
                                src={project.mediaUrl}
                                alt={`${project.name} logo`}
                                className="w-full h-full object-contain p-2.5"
                              />
                            ) : (
                              <span className="text-sm sm:text-base font-mono font-bold tracking-wider text-[#F5F7FF]/90">
                                {project.name
                                  .split(' ')
                                  .map((w) => w[0])
                                  .join('')
                                  .slice(0, 2)
                                  .toUpperCase()}
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Bottom Foil Footer */}
                        <div className="relative z-10 pl-2.5 space-y-2 border-t border-slate-400/15 pt-2.5">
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
