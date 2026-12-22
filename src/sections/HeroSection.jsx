import { useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import {
  ArrowRight,
  Download,
  Mail,
  CheckCircle2,
  GitBranch,
  Clock,
  Sparkles,
  RotateCw,
} from 'lucide-react';
import { LinkedinIcon, GithubIcon } from '../components/SocialIcons';

export function HeroSection({ data }) {
  const email = data?.email || 'sayak.mondal@example.com';
  const linkedin = data?.linkedin || 'https://www.linkedin.com';
  const github = data?.github || 'https://github.com';
  const [isFlipped, setIsFlipped] = useState(false);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), { stiffness: 180, damping: 20 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), { stiffness: 180, damping: 20 });
  const sheenX = useSpring(useTransform(mouseX, [-0.5, 0.5], [0, 100]), { stiffness: 180, damping: 22 });
  const sheenY = useSpring(useTransform(mouseY, [-0.5, 0.5], [0, 100]), { stiffness: 180, damping: 22 });
  const sheenBg = useTransform(
    [sheenX, sheenY],
    ([x, y]) =>
      `radial-gradient(360px circle at ${x}% ${y}%, rgba(32, 217, 232, 0.16), rgba(114, 92, 255, 0.06) 45%, transparent 72%)`
  );

  const handleCardMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleCardMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-28 pb-20 px-4 sm:px-6 overflow-hidden bg-grid-pattern"
    >
      {/* Subtle Ambient Background Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -left-32 w-[520px] h-[520px] rounded-full bg-[#6366F1]/15 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 -right-32 w-[460px] h-[460px] rounded-full bg-[#06B6D4]/12 blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Left Column */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.1 } },
          }}
          className="lg:col-span-7"
        >
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 16 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
            }}
            className="inline-flex items-center gap-2 rounded-full border border-[#6366F1]/30 bg-[#0D1220]/80 px-4 py-1.5 backdrop-blur-md"
          >
            <span className="h-2 w-2 rounded-full bg-[#06B6D4] animate-pulse" />
            <span className="text-xs font-mono tracking-wider text-[#A78BFA] uppercase">
              {data?.statusLabel || 'PROJECT COORDINATOR · DIGITAL PILOTO'}
            </span>
          </motion.div>

          <motion.h1
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.55 } },
            }}
            className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#F8FAFC] leading-[1.12]"
          >
            Turning Digital Ideas Into{' '}
            <span className="text-gradient">Structured Execution.</span>
          </motion.h1>

          <motion.div
            variants={{
              hidden: { opacity: 0, y: 16 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
            }}
            className="mt-6 text-base sm:text-lg text-[#94A3B8] max-w-xl leading-relaxed [&_b]:text-[#F5F7FF] [&_strong]:text-[#F5F7FF] [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5"
            dangerouslySetInnerHTML={{
              __html:
                data?.subtitle ||
                "I'm Sayak Mondal, a Project Coordinator passionate about connecting people, processes, and technology to deliver meaningful digital projects.",
            }}
          />

          {/* CTA Buttons */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 16 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
            }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#6366F1] to-[#06B6D4] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_25px_rgba(99,102,241,0.35)] hover:shadow-[0_0_32px_rgba(6,182,212,0.5)] transition-all duration-300"
            >
              <span>Explore My Work</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>

            <a
              href={data?.resumeUrl || '#contact'}
              download={data?.resumeUrl ? 'Sayak_Mondal_Resume.pdf' : undefined}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-400/20 bg-[#111827]/70 px-6 py-3.5 text-sm font-semibold text-[#F8FAFC] hover:border-[#6366F1]/50 hover:bg-[#111827] transition-all duration-300"
            >
              <Download className="w-4 h-4 text-[#06B6D4]" />
              <span>Download Resume</span>
            </a>
          </motion.div>

          {/* Social Icons */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 12 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.45 } },
            }}
            className="mt-8 flex items-center gap-3"
          >
            <span className="text-xs font-mono uppercase tracking-wider text-[#94A3B8]/70 mr-2">
              Connect
            </span>
            <a
              href={linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="rounded-xl border border-slate-400/15 bg-[#0D1220]/80 p-2.5 text-[#94A3B8] hover:text-[#F8FAFC] hover:border-[#6366F1]/50 transition-all"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="rounded-xl border border-slate-400/15 bg-[#0D1220]/80 p-2.5 text-[#94A3B8] hover:text-[#F8FAFC] hover:border-[#6366F1]/50 transition-all"
            >
              <GithubIcon className="w-4 h-4" />
            </a>
            <a
              href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Email"
              className="rounded-xl border border-slate-400/15 bg-[#0D1220]/80 p-2.5 text-[#94A3B8] hover:text-[#F8FAFC] hover:border-[#06B6D4]/50 transition-all"
            >
              <Mail className="w-4 h-4" />
            </a>
          </motion.div>
        </motion.div>

        {/* Right Column: Interactive 3D Tilt Visual Composition */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          style={{ perspective: 1000 }}
          className="lg:col-span-5 relative"
        >
          <motion.div
            onMouseMove={handleCardMouseMove}
            onMouseLeave={handleCardMouseLeave}
            style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
            className="relative mx-auto max-w-md"
          >
            {/* Animated outer gradient glow */}
            <div
              aria-hidden="true"
              className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-[#6366F1]/30 via-[#A78BFA]/20 to-[#06B6D4]/30 blur-xl opacity-75"
            />
            {/* Subtle rotating orbital ring */}
            <motion.div
              aria-hidden="true"
              animate={{ rotate: 360 }}
              transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
              className="absolute -inset-6 rounded-full border border-dashed border-[#6366F1]/20 -z-10 hidden sm:block"
            />

            {/* Flippable 3D Digital ID / Lanyard Badge Card */}
            <div
              onClick={() => setIsFlipped((prev) => !prev)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setIsFlipped((prev) => !prev);
                }
              }}
              aria-label="Flip 3D Digital ID Badge"
              className="relative cursor-pointer select-none focus:outline-none"
              style={{ perspective: 1400 }}
            >
              {/* Lanyard Clip Notch */}
              <div
                aria-hidden="true"
                className="mx-auto mb-[-10px] relative z-20 w-16 h-5 rounded-t-xl border border-b-0 border-slate-400/25 bg-[#0D1220] flex items-center justify-center shadow-lg"
              >
                <div className="w-8 h-1.5 rounded-full bg-[#080B16] border border-slate-400/30" />
              </div>

              <motion.div
                animate={{ rotateY: isFlipped ? 180 : 0 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformStyle: 'preserve-3d' }}
                className="relative w-full"
              >
                {/* FRONT FACE */}
                <div
                  style={{ backfaceVisibility: 'hidden' }}
                  className="relative overflow-hidden rounded-2xl border border-slate-400/20 bg-[#111827]/95 backdrop-blur-xl p-6 shadow-[0_24px_70px_rgba(0,0,0,0.6)]"
                >
                  <motion.div
                    aria-hidden="true"
                    style={{ background: sheenBg }}
                    className="pointer-events-none absolute inset-0 z-10"
                  />
                  <div className="aspect-[4/4.3] rounded-xl bg-gradient-to-br from-[#0D1220] via-[#131B2E] to-[#080B14] border border-slate-400/15 flex flex-col items-center justify-center relative overflow-hidden">
                    {data?.mediaUrl ? (
                      /\.(mp4|webm|ogg)(\?.*)?$/i.test(data.mediaUrl) ? (
                        <video
                          src={data.mediaUrl}
                          autoPlay
                          loop
                          muted
                          playsInline
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <img
                          src={data.mediaUrl}
                          alt="Sayak Mondal"
                          fetchPriority="high"
                          decoding="async"
                          className="h-full w-full object-cover"
                        />
                      )
                    ) : (
                      <>
                        <div className="absolute inset-0 bg-grid-pattern opacity-45" />
                        <div
                          aria-hidden="true"
                          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-44 h-44 rounded-full bg-[#725CFF]/20 blur-2xl"
                        />
                        <div className="relative z-10 flex flex-col items-center text-center px-6">
                          <div className="w-28 h-28 rounded-full bg-gradient-to-br from-[#725CFF]/35 via-[#A78BFA]/25 to-[#20D9E8]/35 border border-[#A78BFA]/50 flex items-center justify-center shadow-[0_0_40px_rgba(114,92,255,0.35)]">
                            <span className="text-3xl font-extrabold tracking-wider text-[#F5F7FF]">
                              SM
                            </span>
                          </div>
                          <p className="mt-5 text-base font-bold text-[#F5F7FF] tracking-wide">
                            Sayak Mondal
                          </p>
                          <p className="mt-1 text-xs font-mono text-[#20D9E8]">
                            Digital Operations &amp; Project Coordination
                          </p>
                        </div>
                      </>
                    )}
                  </div>

                  <div className="mt-4 flex items-center justify-between text-xs text-[#94A3B8] font-mono">
                    <span className="flex items-center gap-1.5">
                      <GitBranch className="w-3.5 h-3.5 text-[#725CFF]" />
                      Scope → Plan → Deliver
                    </span>
                    <span className="inline-flex items-center gap-1 text-[#20D9E8]">
                      <RotateCw className="w-3 h-3" /> Flip ID
                    </span>
                  </div>
                </div>

                {/* BACK FACE */}
                <div
                  style={{
                    backfaceVisibility: 'hidden',
                    transform: 'rotateY(180deg)',
                  }}
                  className="absolute inset-0 overflow-hidden rounded-2xl border border-[#20D9E8]/35 bg-gradient-to-br from-[#121A2B] via-[#0D1322] to-[#080B16] backdrop-blur-xl p-6 shadow-[0_24px_70px_rgba(0,0,0,0.65)] flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between border-b border-slate-400/15 pb-3">
                      <div>
                        <p className="text-[10px] font-mono uppercase tracking-widest text-[#20D9E8]">
                          Digital ID · Pass
                        </p>
                        <p className="text-lg font-bold text-[#F5F7FF] mt-0.5">
                          Sayak Mondal
                        </p>
                      </div>
                      <span className="rounded-full border border-[#20D9E8]/30 bg-[#20D9E8]/10 px-2.5 py-1 text-[10px] font-mono text-[#20D9E8]">
                        VERIFIED
                      </span>
                    </div>

                    <div className="mt-4 space-y-2.5 text-xs">
                      <div className="flex justify-between">
                        <span className="text-[#94A3B8]">Role</span>
                        <span className="text-[#F5F7FF] font-medium">Project Coordinator</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#94A3B8]">Organization</span>
                        <span className="text-[#F5F7FF] font-medium">Digital Piloto</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#94A3B8]">Focus</span>
                        <span className="text-[#20D9E8] font-mono">Web · SEO · Agile</span>
                      </div>
                    </div>

                    <div className="mt-5">
                      <p className="text-[10px] font-mono uppercase tracking-wider text-[#725CFF] mb-2">
                        Core Capabilities
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {[
                          'Jira',
                          'Agile & Scrum',
                          'Stakeholder Sync',
                          'SEO Ops',
                          'WordPress',
                          'GA4 & GSC',
                        ].map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md border border-slate-400/20 bg-[#080B16]/80 px-2 py-1 text-[10px] font-mono text-[#F5F7FF]/90"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-400/15 flex items-center justify-between text-xs font-mono">
                    <span className="text-[#94A3B8] truncate max-w-[180px]">{email}</span>
                    <span className="inline-flex items-center gap-1 text-[#20D9E8]">
                      <RotateCw className="w-3 h-3" /> Front
                    </span>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Floating Project Status Card */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="hidden sm:flex items-center gap-3 absolute -top-5 -right-6 rounded-xl border border-slate-400/20 bg-[#0D1220]/95 backdrop-blur-xl px-4 py-3 shadow-xl"
            >
              <div className="rounded-lg bg-[#6366F1]/15 p-2 text-[#A78BFA]">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-semibold text-[#F8FAFC]">
                  Cross-Team Sync
                </p>
                <p className="text-[11px] text-[#94A3B8]">
                  Web · SEO · Marketing
                </p>
              </div>
            </motion.div>

            {/* Floating Task Completion Widget */}
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
              className="hidden sm:flex items-center gap-3 absolute -bottom-5 -left-6 rounded-xl border border-slate-400/20 bg-[#0D1220]/95 backdrop-blur-xl px-4 py-3 shadow-xl"
            >
              <div className="rounded-lg bg-[#06B6D4]/15 p-2 text-[#06B6D4]">
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-semibold text-[#F8FAFC]">
                  Structured Delivery
                </p>
                <p className="text-[11px] text-[#94A3B8] flex items-center gap-1">
                  <Clock className="w-3 h-3" /> Clear Milestones
                </p>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
