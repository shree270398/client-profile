import { motion } from 'framer-motion'
import { profile } from '../data/profile'

const variants = {
  hidden: {},
  visible: (delay = 0) => ({
    transition: { staggerChildren: 0.08, delayChildren: delay },
  }),
}
const item = {
  hidden: { opacity: 0, y: 20, scale: 0.9 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.8 } },
}

export default function Loader() {
  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-navy-950"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.7, ease: 'easeInOut' } }}
      aria-label="Loading"
    >
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full bg-forest-500/20 blur-[120px]" />
        <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full bg-navy-600/30 blur-[120px]" />
      </div>

      <motion.div
        variants={variants}
        initial="hidden"
        animate="visible"
        className="relative flex flex-col items-center"
      >
        <motion.div variants={item} className="relative mb-8">
          <motion.span
            className="absolute -inset-6 rounded-full border-2 border-forest-500/30"
            animate={{ rotate: 360, scale: [1, 1.08, 1] }}
            transition={{ repeat: Infinity, duration: 3.2, ease: 'easeInOut' }}
          />
          <motion.span
            className="absolute -inset-10 rounded-full border border-emerald-400/20"
            animate={{ rotate: -360, scale: [1.05, 1, 1.05] }}
            transition={{ repeat: Infinity, duration: 4.4, ease: 'easeInOut' }}
          />
          <div className="relative h-24 w-24 rounded-3xl bg-gradient-to-br from-navy-700 via-navy-500 to-forest-500 flex items-center justify-center shadow-glow">
            <span className="font-display text-3xl font-bold text-white">{profile.initials}</span>
          </div>
        </motion.div>

        <motion.h1
          variants={item}
          className="font-display text-xl md:text-2xl font-semibold text-white tracking-wide"
        >
          {profile.name}
        </motion.h1>
        <motion.p
          variants={item}
          className="mt-2 text-xs tracking-[0.3em] uppercase text-forest-300"
        >
          CSR &amp; Sustainability Leadership
        </motion.p>

        <motion.div variants={item} className="mt-8 h-px w-48 overflow-hidden bg-white/10">
          <motion.div
            className="h-full bg-gradient-to-r from-forest-500 to-emerald-400"
            initial={{ width: 0 }}
            animate={{ width: '100%' }}
            transition={{ duration: 1.6, ease: 'easeInOut' }}
          />
        </motion.div>
      </motion.div>
    </motion.div>
  )
}
