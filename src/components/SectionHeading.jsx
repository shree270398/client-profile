import { motion } from 'framer-motion'

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  dark = false,
  className = '',
}) {
  const alignCls = align === 'center' ? 'text-center mx-auto items-center' : 'text-left items-start'
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`max-w-2xl flex flex-col ${alignCls} ${className}`}
    >
      {eyebrow && (
        <span
          className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold tracking-[0.18em] uppercase mb-5 ${
            dark
              ? 'bg-white/10 text-emerald-300 ring-1 ring-white/15'
              : 'bg-forest-50 text-forest-600 ring-1 ring-forest-200 dark:bg-forest-500/10 dark:text-forest-300 dark:ring-forest-500/30'
          }`}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          {eyebrow}
        </span>
      )}
      <h2
        className={`font-display text-3xl md:text-5xl font-bold tracking-tight ${
          dark ? 'text-white' : 'text-navy-950 dark:text-white'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-5 text-base md:text-lg leading-relaxed ${
            dark ? 'text-navy-200' : 'text-navy-600 dark:text-navy-300'
          }`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}
