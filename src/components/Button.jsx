import { motion } from 'framer-motion'

const base =
  'inline-flex items-center justify-center gap-2.5 rounded-full font-semibold text-sm md:text-[15px] transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-navy-950'

const variants = {
  primary:
    'bg-gradient-to-r from-navy-800 via-navy-700 to-forest-600 text-white shadow-lift hover:shadow-glow hover:-translate-y-0.5 px-7 py-3.5',
  outline:
    'border border-navy-200 dark:border-navy-700 text-navy-900 dark:text-white bg-white/40 dark:bg-white/5 backdrop-blur hover:border-forest-400 hover:text-forest-600 dark:hover:text-forest-300 hover:-translate-y-0.5 px-7 py-3.5',
  ghost:
    'text-navy-700 dark:text-navy-200 hover:text-forest-600 dark:hover:text-forest-300 px-4 py-2',
}

export default function Button({
  children,
  variant = 'primary',
  href,
  onClick,
  icon: Icon,
  className = '',
  ...props
}) {
  const cls = `${base} ${variants[variant]} ${className}`
  const inner = (
    <>
      {children}
      {Icon && <Icon className="text-[1.05em]" aria-hidden />}
    </>
  )

  if (href) {
    return (
      <motion.a
        href={href}
        onClick={onClick}
        whileTap={{ scale: 0.97 }}
        className={cls}
        {...props}
      >
        {inner}
      </motion.a>
    )
  }
  return (
    <motion.button whileTap={{ scale: 0.97 }} onClick={onClick} className={cls} {...props}>
      {inner}
    </motion.button>
  )
}
