import { Mail } from 'lucide-react';
import { LinkedinIcon, GithubIcon } from './SocialIcons';

export function Footer({ data }) {
  const currentYear = new Date().getFullYear();
  const email = data?.email || 'sayak.mondal@example.com';
  const linkedin = data?.linkedin || 'https://www.linkedin.com';
  const github = data?.github || 'https://github.com';

  return (
    <footer className="border-t border-slate-400/15 bg-[#080B14] py-12 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-center md:text-left">
          <p className="text-sm font-bold tracking-[0.14em] text-[#F8FAFC]">
            SAYAK MONDAL
          </p>
          <p className="mt-1 text-xs text-[#94A3B8]">
            Project Coordinator | Digital Project Management | Technical Project Coordination
          </p>
          <p className="mt-1 text-xs text-[#94A3B8]/80">
            Connecting People, Processes &amp; Technology.
          </p>
        </div>

        <div className="flex items-center gap-4">
          <a
            href={linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="rounded-xl border border-slate-400/15 bg-[#111827]/70 p-2.5 text-[#94A3B8] hover:text-[#F8FAFC] hover:border-[#6366F1]/50 transition-all"
          >
            <LinkedinIcon className="w-4 h-4" />
          </a>
          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="rounded-xl border border-slate-400/15 bg-[#111827]/70 p-2.5 text-[#94A3B8] hover:text-[#F8FAFC] hover:border-[#6366F1]/50 transition-all"
          >
            <GithubIcon className="w-4 h-4" />
          </a>
          <a
            href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Email"
            className="rounded-xl border border-slate-400/15 bg-[#111827]/70 p-2.5 text-[#94A3B8] hover:text-[#F8FAFC] hover:border-[#06B6D4]/50 transition-all"
          >
            <Mail className="w-4 h-4" />
          </a>
        </div>

        <p className="text-xs text-[#94A3B8]/80">
          &copy; {currentYear} Sayak Mondal. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
