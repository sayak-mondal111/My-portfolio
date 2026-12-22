import { useState, useEffect, useRef, lazy, Suspense } from 'react';
import { motion } from 'framer-motion';
import { Mail, Download, Send } from 'lucide-react';
import { LinkedinIcon, GithubIcon } from '../components/SocialIcons';
import { SectionHeader } from '../components/SectionHeader';

const Globe3D = lazy(() =>
  import('../components/Globe3D').then((m) => ({ default: m.Globe3D }))
);

export function ContactSection({ data }) {
  const contactEmail = data?.email || 'sayak.mondal@example.com';
  const linkedin = data?.linkedin || 'https://www.linkedin.com';
  const github = data?.github || 'https://github.com';
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [showGlobe, setShowGlobe] = useState(false);
  const globeTriggerRef = useRef(null);

  useEffect(() => {
    const el = globeTriggerRef.current;
    if (!el || showGlobe) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShowGlobe(true);
          observer.disconnect();
        }
      },
      { rootMargin: '250px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [showGlobe]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const mailSubject = encodeURIComponent(subject || `Portfolio Inquiry from ${name}`);
    const mailBody = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`
    );
    window.open(
      `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(contactEmail)}&su=${mailSubject}&body=${mailBody}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <section id="contact" className="py-24 px-4 sm:px-6 relative">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          label="Get In Touch"
          title="Let's Build Something Meaningful."
          subtitle="Open to discussing project coordination opportunities, digital operations, and collaborative initiatives."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left: Direct Channels */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-4"
          >
            <a
              href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(contactEmail)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 rounded-2xl border border-slate-400/15 bg-[#111827]/80 p-5 hover:border-[#06B6D4]/50 transition-all"
            >
              <div className="rounded-xl bg-[#06B6D4]/15 p-3 text-[#06B6D4]">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-[#94A3B8]">
                  Email
                </p>
                <p className="text-sm font-semibold text-[#F8FAFC]">
                  {contactEmail}
                </p>
              </div>
            </a>

            <a
              href={linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 rounded-2xl border border-slate-400/15 bg-[#111827]/80 p-5 hover:border-[#6366F1]/50 transition-all"
            >
              <div className="rounded-xl bg-[#6366F1]/15 p-3 text-[#A78BFA]">
                <LinkedinIcon className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-[#94A3B8]">
                  LinkedIn
                </p>
                <p className="text-sm font-semibold text-[#F8FAFC]">
                  Connect on LinkedIn
                </p>
              </div>
            </a>

            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 rounded-2xl border border-slate-400/15 bg-[#111827]/80 p-5 hover:border-[#6366F1]/50 transition-all"
            >
              <div className="rounded-xl bg-[#6366F1]/15 p-3 text-[#A78BFA]">
                <GithubIcon className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-[#94A3B8]">
                  GitHub
                </p>
                <p className="text-sm font-semibold text-[#F8FAFC]">
                  Explore Repositories
                </p>
              </div>
            </a>

            <a
              href={data?.resumeUrl || `mailto:${contactEmail}?subject=Resume%20Request`}
              download={data?.resumeUrl ? 'Sayak_Mondal_Resume.pdf' : undefined}
              className="flex items-center gap-4 rounded-2xl border border-[#6366F1]/30 bg-gradient-to-r from-[#6366F1]/10 to-[#06B6D4]/10 p-5 hover:border-[#06B6D4]/60 transition-all"
            >
              <div className="rounded-xl bg-[#06B6D4]/20 p-3 text-[#06B6D4]">
                <Download className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-[#06B6D4]">
                  Resume
                </p>
                <p className="text-sm font-semibold text-[#F8FAFC]">
                  Request / Download Resume
                </p>
              </div>
            </a>

            <div ref={globeTriggerRef} className="min-h-[300px]">
              {showGlobe ? (
                <Suspense
                  fallback={
                    <div className="h-[300px] rounded-2xl border border-slate-400/15 bg-[#121A2B]/60 flex items-center justify-center text-xs font-mono text-[#94A3B8]">
                      Loading 3D Globe...
                    </div>
                  }
                >
                  <Globe3D />
                </Suspense>
              ) : (
                <div className="h-[300px] rounded-2xl border border-slate-400/15 bg-[#121A2B]/40" />
              )}
            </div>
          </motion.div>

          {/* Right: Contact Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-7 rounded-2xl border border-slate-400/15 bg-[#111827]/85 p-6 sm:p-8 space-y-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-mono uppercase tracking-wider text-[#94A3B8] mb-2"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full rounded-xl border border-slate-400/15 bg-[#0D1220] px-4 py-3 text-sm text-[#F8FAFC] placeholder-[#94A3B8]/50 focus:border-[#6366F1] focus:outline-none transition-colors"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-mono uppercase tracking-wider text-[#94A3B8] mb-2"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-slate-400/15 bg-[#0D1220] px-4 py-3 text-sm text-[#F8FAFC] placeholder-[#94A3B8]/50 focus:border-[#6366F1] focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="block text-xs font-mono uppercase tracking-wider text-[#94A3B8] mb-2"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Project coordination or collaboration"
                className="w-full rounded-xl border border-slate-400/15 bg-[#0D1220] px-4 py-3 text-sm text-[#F8FAFC] placeholder-[#94A3B8]/50 focus:border-[#6366F1] focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-xs font-mono uppercase tracking-wider text-[#94A3B8] mb-2"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about your project or opportunity..."
                className="w-full rounded-xl border border-slate-400/15 bg-[#0D1220] px-4 py-3 text-sm text-[#F8FAFC] placeholder-[#94A3B8]/50 focus:border-[#6366F1] focus:outline-none transition-colors resize-none"
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
              <p className="text-xs text-[#94A3B8]">
                Submitting opens your default email client with your message pre-filled.
              </p>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#6366F1] to-[#06B6D4] px-6 py-3 text-sm font-semibold text-white shadow-[0_0_20px_rgba(99,102,241,0.35)] hover:shadow-[0_0_28px_rgba(6,182,212,0.5)] transition-all"
              >
                <Send className="w-4 h-4" />
                <span>Send Message</span>
              </button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
