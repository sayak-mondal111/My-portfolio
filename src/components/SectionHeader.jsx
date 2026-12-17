import { motion } from 'framer-motion';

export function SectionHeader({
  label,
  title,
  subtitle,
  align = 'left',
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5 }}
      className={`mb-12 ${align === 'center' ? 'text-center mx-auto max-w-2xl' : 'max-w-2xl'}`}
    >
      <span className="inline-flex items-center gap-2 rounded-full border border-[#6366F1]/30 bg-[#6366F1]/10 px-3.5 py-1 text-xs font-mono uppercase tracking-wider text-[#A78BFA]">
        {label}
      </span>
      <h2 className="mt-4 text-3xl sm:text-4xl font-bold tracking-tight text-[#F8FAFC] leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base sm:text-lg text-[#94A3B8] leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
