import { useState } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Layers } from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { CaseStudyModal } from '../components/CaseStudyModal';
import {
  projectsData,
  projectCategories,
} from '../data/projects';

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeProject, setActiveProject] = useState(null);
  const [hoveredId, setHoveredId] = useState(projectsData[0].id);

  const filteredProjects =
    selectedCategory === 'All'
      ? projectsData
      : projectsData.filter((p) => p.category === selectedCategory);

  const spotlightProject =
    filteredProjects.find((p) => p.id === hoveredId) || filteredProjects[0];

  // 3D Paper Tilt & Sheen Physics
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), { stiffness: 220, damping: 22 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-12, 12]), { stiffness: 220, damping: 22 });
  const sheenX = useSpring(useTransform(mouseX, [-0.5, 0.5], [0, 100]), { stiffness: 200, damping: 25 });
  const sheenY = useSpring(useTransform(mouseY, [-0.5, 0.5], [0, 100]), { stiffness: 200, damping: 25 });
  const sheenBackground = useTransform(
    [sheenX, sheenY],
    ([x, y]) =>
      `radial-gradient(420px circle at ${x}% ${y}%, rgba(32, 217, 232, 0.14), rgba(114, 92, 255, 0.06) 40%, transparent 70%)`
  );

  const handlePaperMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePaperLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section id="projects" className="py-24 px-4 sm:px-6 relative">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          label="Portfolio"
          title="Selected Projects & Contributions"
          subtitle="Hover or select any project to inspect my Project Coordinator contribution and execution scope."
        />

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2 mb-10">
          {projectCategories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => {
                setSelectedCategory(category);
                const first =
                  category === 'All'
                    ? projectsData[0]
                    : projectsData.find((p) => p.category === category);
                if (first) setHoveredId(first.id);
              }}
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

        {/* Interactive Split Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Numbered Editorial List */}
          <div className="lg:col-span-6 space-y-2.5">
            {filteredProjects.map((project, idx) => {
              const isSelected = spotlightProject?.id === project.id;
              return (
                <motion.button
                  key={project.id}
                  type="button"
                  onMouseEnter={() => setHoveredId(project.id)}
                  onClick={() => setActiveProject(project)}
                  whileHover={{ x: 6 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                  className={`w-full text-left rounded-2xl border px-5 py-4 transition-all flex items-center justify-between gap-4 ${
                    isSelected
                      ? 'border-[#725CFF]/60 bg-[#121A2B] shadow-[0_8px_30px_rgba(114,92,255,0.15)]'
                      : 'border-slate-400/10 bg-[#121A2B]/40 hover:border-slate-400/30'
                  }`}
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <span
                      className={`text-xs font-mono font-bold ${
                        isSelected ? 'text-[#20D9E8]' : 'text-[#94A3B8]/60'
                      }`}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <div className="truncate">
                      <h3 className="text-base sm:text-lg font-bold text-[#F5F7FF] truncate">
                        {project.name}
                      </h3>
                      <p className="text-xs text-[#94A3B8]">{project.industry}</p>
                    </div>
                  </div>

                  <ArrowUpRight
                    className={`w-4 h-4 shrink-0 transition-transform ${
                      isSelected
                        ? 'text-[#20D9E8] translate-x-0.5 -translate-y-0.5'
                        : 'text-[#94A3B8]/50'
                    }`}
                  />
                </motion.button>
              );
            })}
          </div>

          {/* Right: 3D Paper Bend Spotlight Preview Card */}
          <div className="lg:col-span-6 flex" style={{ perspective: 1200 }}>
            <AnimatePresence mode="wait">
              {spotlightProject && (
                <motion.div
                  key={spotlightProject.id}
                  initial={{ opacity: 0, rotateY: -12, rotateX: 5, scale: 0.96 }}
                  animate={{ opacity: 1, rotateY: 0, rotateX: 0, scale: 1 }}
                  exit={{ opacity: 0, rotateY: 12, rotateX: -5, scale: 0.96 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  onMouseMove={handlePaperMove}
                  onMouseLeave={handlePaperLeave}
                  style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
                  className="card-premium relative overflow-hidden rounded-2xl p-6 sm:p-8 w-full flex flex-col justify-between"
                >
                  {/* Dynamic 3D Paper Light Sheen */}
                  <motion.div
                    aria-hidden="true"
                    style={{ background: sheenBackground }}
                    className="pointer-events-none absolute inset-0 z-0"
                  />
                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-full border border-[#20D9E8]/30 bg-[#20D9E8]/10 px-3 py-1 text-xs font-mono text-[#20D9E8]">
                      {spotlightProject.industry}
                    </span>
                    <span className="text-xs font-mono text-[#94A3B8]">
                      Role: Project Coordinator
                    </span>
                  </div>

                  <h3 className="mt-4 text-2xl sm:text-3xl font-bold text-[#F5F7FF]">
                    {spotlightProject.name}
                  </h3>

                  <p className="mt-3 text-sm sm:text-base text-[#94A3B8] leading-relaxed">
                    {spotlightProject.overview}
                  </p>

                  <div className="mt-5 rounded-xl border border-[#725CFF]/25 bg-[#080B16]/70 p-4 space-y-3">
                    <p className="text-xs font-mono uppercase tracking-wider text-[#725CFF]">
                      My Contribution
                    </p>
                    <p className="text-xs sm:text-sm text-[#F5F7FF]/90 leading-relaxed flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#20D9E8] shrink-0 mt-0.5" />
                      <span>{spotlightProject.contribution}</span>
                    </p>
                    {spotlightProject.caseStudy?.coordinationScope && (
                      <ul className="space-y-1.5 pt-2 border-t border-slate-400/10">
                        {spotlightProject.caseStudy.coordinationScope.map((item, i) => (
                          <li key={i} className="text-xs text-[#94A3B8] flex items-start gap-2">
                            <span className="text-[#20D9E8] mt-0.5">•</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="mt-5">
                    <p className="flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[#94A3B8] mb-2.5">
                      <Layers className="w-3.5 h-3.5 text-[#20D9E8]" />
                      <span>Platforms &amp; Stack</span>
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {spotlightProject.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-slate-400/15 bg-[#080B16] px-3 py-1 text-xs font-medium text-[#F5F7FF]/90"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveProject(spotlightProject)}
                    className="mt-6 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#725CFF] to-[#20D9E8] px-5 py-3 text-sm font-semibold text-white shadow-[0_0_24px_rgba(114,92,255,0.3)] hover:shadow-[0_0_32px_rgba(32,217,232,0.45)] transition-all"
                  >
                    <span>Open Full Case Study</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      <CaseStudyModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}
