import { motion } from 'framer-motion';

const items = [
  'PROJECT COORDINATION',
  'DIGITAL OPERATIONS',
  'TECHNICAL PROJECT MANAGEMENT',
  'SEO & MARKETING',
  'STRUCTURED EXECUTION',
  'STAKEHOLDER ALIGNMENT',
];

export function KineticMarquee() {
  return (
    <div className="relative overflow-hidden border-y border-slate-400/15 bg-[#0D1220]/70 py-4 backdrop-blur-md">
      <motion.div
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
        className="flex w-max items-center gap-8 whitespace-nowrap"
      >
        {[...items, ...items].map((item, idx) => (
          <div key={idx} className="flex items-center gap-8">
            <span className="text-xs sm:text-sm font-mono font-semibold tracking-[0.22em] text-[#94A3B8] hover:text-[#F8FAFC] transition-colors">
              {item}
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-[#06B6D4]" />
          </div>
        ))}
      </motion.div>
    </div>
  );
}
