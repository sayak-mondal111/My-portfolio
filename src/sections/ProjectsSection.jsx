import { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Layers, Compass } from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { CaseStudyModal } from '../components/CaseStudyModal';
import {
  projectsData,
  projectCategories,
} from '../data/projects';

const RING_DEGS = [0, 60, -60];

export function ProjectsSection({ customProjects = [] }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeProject, setActiveProject] = useState(null);

  const allProjects = useMemo(() => {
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
    return [...normalizedCustom, ...projectsData];
  }, [customProjects]);

  const filteredProjects = useMemo(
    () =>
      selectedCategory === 'All'
        ? allProjects
        : allProjects.filter((p) => p.category === selectedCategory),
    [selectedCategory, allProjects]
  );

  const [selectedId, setSelectedId] = useState(() => allProjects[0]?.id);
  const spotlightProject =
    filteredProjects.find((p) => p.id === selectedId) || filteredProjects[0];

  const sectionRef = useRef(null);
  const nodeRefs = useRef([]);
  const isPausedRef = useRef(false);
  const isVisibleRef = useRef(false);
  const orbitTimeRef = useRef(0);
  const selectedIdRef = useRef(spotlightProject?.id);
  const projectsRef = useRef(filteredProjects);

  selectedIdRef.current = spotlightProject?.id;
  projectsRef.current = filteredProjects;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const applyPositions = (t) => {
      const list = projectsRef.current;
      const total = list.length;
      const rx = 45;
      const ry = 23;

      for (let idx = 0; idx < total; idx++) {
        const el = nodeRefs.current[idx];
        const project = list[idx];
        if (!el || !project) continue;

        const ringIndex = idx % 3;
        const ringRad = (RING_DEGS[ringIndex] * Math.PI) / 180;
        const nodesInThisRing = Math.ceil((total - ringIndex) / 3);
        const posInRing = Math.floor(idx / 3);
        const ringOffset = ringIndex * 0.7;

        const theta =
          t * (ringIndex === 1 ? -0.85 : 1) +
          ringOffset +
          (posInRing / Math.max(nodesInThisRing, 1)) * Math.PI * 2;

        const ex = rx * Math.cos(theta);
        const ey = ry * Math.sin(theta);
        const left = 50 + ex * Math.cos(ringRad) - ey * Math.sin(ringRad);
        const top = 50 + ex * Math.sin(ringRad) + ey * Math.cos(ringRad);

        const isSelected = selectedIdRef.current === project.id;
        const depth = Math.sin(theta);
        const depthScale = isSelected ? 1.18 : 0.78 + (depth + 1) * 0.19;
        const depthOpacity = isSelected ? 1 : 0.52 + (depth + 1) * 0.24;
        const zIndex = isSelected ? 40 : depth >= 0 ? 30 : 10;

        el.style.left = `${left}%`;
        el.style.top = `${top}%`;
        el.style.zIndex = String(zIndex);
        el.style.opacity = String(depthOpacity);
        el.style.transform = `translate(-50%, -50%) scale(${depthScale})`;
      }
    };

    // Place nodes immediately on mount/update
    applyPositions(orbitTimeRef.current);

    let rafId = null;
    let last = performance.now();

    const tick = (now) => {
      if (!isVisibleRef.current || document.hidden) {
        rafId = null;
        return;
      }
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (!isPausedRef.current) {
        orbitTimeRef.current += dt * 0.45;
      }
      applyPositions(orbitTimeRef.current);
      rafId = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisibleRef.current = entry.isIntersecting;
        if (entry.isIntersecting && rafId === null) {
          last = performance.now();
          rafId = requestAnimationFrame(tick);
        }
      },
      { rootMargin: '100px' }
    );
    observer.observe(section);

    return () => {
      observer.disconnect();
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [filteredProjects, selectedId]);

  return (
    <section ref={sectionRef} id="projects" className="py-24 px-4 sm:px-6 relative">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          label="Execution Constellation"
          title="Selected Projects & Contributions"
          subtitle="Select any orbital project node around the Execution Hub to inspect its scope, logo, and case study."
        />

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2 mb-12">
          {projectCategories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => {
                setSelectedCategory(category);
                const first =
                  category === 'All'
                    ? allProjects[0]
                    : allProjects.find((p) => p.category === category);
                if (first) setSelectedId(first.id);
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

        {/* Orbital Constellation + Spotlight Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left: Orbital Constellation Map */}
          <div className="lg:col-span-7 flex items-center justify-center">
            <div
              onMouseEnter={() => {
                isPausedRef.current = true;
              }}
              onMouseLeave={() => {
                isPausedRef.current = false;
              }}
              className="relative w-[330px] h-[330px] sm:w-[460px] sm:h-[460px] flex items-center justify-center"
            >
              {/* 3 Tilted Glowing Atom Elliptical Rings */}
              {RING_DEGS.map((deg, ringIdx) => (
                <div
                  key={deg}
                  aria-hidden="true"
                  style={{ transform: `rotate(${deg}deg)` }}
                  className="pointer-events-none absolute inset-0 flex items-center justify-center"
                >
                  <div
                    className={`w-[90%] h-[46%] rounded-[100%] border ${
                      ringIdx === 1
                        ? 'border-[#725CFF]/60 shadow-[0_0_24px_rgba(114,92,255,0.35),inset_0_0_16px_rgba(114,92,255,0.2)]'
                        : 'border-[#20D9E8]/60 shadow-[0_0_24px_rgba(32,217,232,0.35),inset_0_0_16px_rgba(32,217,232,0.2)]'
                    }`}
                  />
                </div>
              ))}

              {/* Center Execution Hub */}
              <div className="relative z-20 w-24 h-24 sm:w-28 sm:h-28 rounded-full border border-[#20D9E8]/50 bg-gradient-to-br from-[#121A2B] to-[#080B16] flex flex-col items-center justify-center text-center shadow-[0_0_45px_rgba(114,92,255,0.4)]">
                <Compass className="w-5 h-5 text-[#20D9E8] mb-1" />
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#F5F7FF] font-bold">
                  Execution
                </span>
                <span className="text-[9px] font-mono text-[#94A3B8]">Hub</span>
              </div>

              {/* Project Nodes Moving in True 3D Depth (zero React re-renders via direct ref updates) */}
              <div className="absolute inset-0 pointer-events-none">
                {filteredProjects.map((project, idx) => {
                  const isSelected = spotlightProject?.id === project.id;

                  return (
                    <button
                      key={project.id}
                      ref={(el) => {
                        nodeRefs.current[idx] = el;
                      }}
                      type="button"
                      onMouseEnter={() => setSelectedId(project.id)}
                      onClick={() => setSelectedId(project.id)}
                      style={{
                        left: '50%',
                        top: '50%',
                        transform: 'translate(-50%, -50%)',
                        willChange: 'transform, left, top, opacity',
                      }}
                      className="pointer-events-auto absolute group flex flex-col items-center focus:outline-none"
                    >
                      <div
                        className={`w-11 h-11 sm:w-13 sm:h-13 rounded-full border flex items-center justify-center overflow-hidden transition-colors duration-200 ${
                          isSelected
                            ? 'border-[#20D9E8] bg-[#121A2B] shadow-[0_0_25px_rgba(32,217,232,0.65)]'
                            : 'border-slate-400/25 bg-[#080B16]/90 hover:border-[#725CFF]/70'
                        }`}
                      >
                        {project.mediaUrl ? (
                          <img
                            src={project.mediaUrl}
                            alt={project.name}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-contain p-1.5"
                          />
                        ) : (
                          <span className="text-[11px] font-mono font-bold text-[#F5F7FF]">
                            {project.name
                              .split(' ')
                              .map((w) => w[0])
                              .join('')
                              .slice(0, 2)
                              .toUpperCase()}
                          </span>
                        )}
                      </div>
                      <span
                        className={`mt-1 px-2 py-0.5 rounded-md text-[10px] font-medium whitespace-nowrap transition-colors ${
                          isSelected
                            ? 'bg-[#725CFF]/30 text-[#F5F7FF] border border-[#725CFF]/40'
                            : 'text-[#94A3B8] group-hover:text-[#F5F7FF]'
                        }`}
                      >
                        {project.name.length > 15
                          ? `${project.name.slice(0, 14)}…`
                          : project.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Active Project Spotlight Card */}
          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              {spotlightProject && (
                <motion.div
                  key={spotlightProject.id}
                  initial={{ opacity: 0, y: 14, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -14, scale: 0.98 }}
                  transition={{ duration: 0.25 }}
                  className="card-premium rounded-2xl p-6 sm:p-7 space-y-5"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-full border border-[#20D9E8]/30 bg-[#20D9E8]/10 px-3 py-1 text-xs font-mono text-[#20D9E8]">
                      {spotlightProject.industry}
                    </span>
                    {spotlightProject.mediaUrl && (
                      <img
                        src={spotlightProject.mediaUrl}
                        alt={spotlightProject.name}
                        loading="lazy"
                        decoding="async"
                        className="h-8 w-8 rounded-full object-contain bg-[#080B16] p-1 border border-slate-400/20"
                      />
                    )}
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold text-[#F5F7FF]">
                      {spotlightProject.name}
                    </h3>
                    <p className="mt-2 text-sm text-[#94A3B8] leading-relaxed">
                      {spotlightProject.overview}
                    </p>
                  </div>

                  <div className="rounded-xl border border-[#725CFF]/25 bg-[#080B16]/70 p-4">
                    <p className="text-xs font-mono uppercase tracking-wider text-[#725CFF] mb-1.5">
                      My Contribution
                    </p>
                    <p className="text-xs sm:text-sm text-[#F5F7FF]/90 leading-relaxed flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#20D9E8] shrink-0 mt-0.5" />
                      <span>{spotlightProject.contribution}</span>
                    </p>
                  </div>

                  <div>
                    <p className="flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[#94A3B8] mb-2">
                      <Layers className="w-3.5 h-3.5 text-[#20D9E8]" />
                      <span>Platforms &amp; Stack</span>
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {spotlightProject.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-slate-400/15 bg-[#080B16] px-2.5 py-1 text-xs font-medium text-[#F5F7FF]/90"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveProject(spotlightProject)}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#725CFF] to-[#20D9E8] px-5 py-3 text-sm font-semibold text-white shadow-[0_0_24px_rgba(114,92,255,0.3)] hover:shadow-[0_0_32px_rgba(32,217,232,0.45)] transition-all"
                  >
                    <span>Open Case Study Book</span>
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
