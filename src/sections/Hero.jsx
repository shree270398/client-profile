import { motion } from 'framer-motion'
import { FiArrowDown, FiDownload, FiPlay, FiAward, FiUsers } from 'react-icons/fi'
import { profile } from '../data/profile'
import { fadeLeft, fadeRight, stagger, staggerItem, blurReveal } from '../utils/motion'
import Counter from '../components/Counter'
import Button from '../components/Button'

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden pt-28 md:pt-32 lg:pt-36 pb-16 md:pb-24"
      aria-label="Introduction"
    >
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute inset-0 grid-pattern opacity-70" />
        <div className="absolute -top-32 -left-32 h-[500px] w-[500px] rounded-full bg-navy-200/50 dark:bg-navy-700/20 blur-[120px]" />
        <div className="absolute top-40 -right-40 h-[600px] w-[600px] rounded-full bg-forest-200/50 dark:bg-forest-500/15 blur-[130px]" />
        <div className="absolute bottom-0 left-1/3 h-[400px] w-[400px] rounded-full bg-emerald-100/60 dark:bg-emerald-500/10 blur-[120px]" />
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:gap-10 lg:grid-cols-[1.1fr_0.9fr] px-5 lg:px-8">
        <motion.div variants={stagger} initial="hidden" animate="visible">
          <motion.div variants={staggerItem} className="inline-flex items-center gap-2.5 rounded-full glass px-4 py-2 text-xs md:text-[13px] font-medium text-navy-700 dark:text-navy-100 shadow-soft">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            {profile.designation} · {profile.organization}
          </motion.div>

          <motion.h1
            variants={staggerItem}
            className="mt-6 font-display text-4xl sm:text-5xl lg:text-6xl xl:text-[4.2rem] font-bold leading-[1.06] tracking-tight text-navy-950 dark:text-white"
          >
            Turning corporate capital into{' '}
            <span className="text-gradient">community capital.</span>
          </motion.h1>

          <motion.p variants={staggerItem} className="mt-6 max-w-xl text-lg text-navy-600 dark:text-navy-200">
            {profile.mission}
          </motion.p>

          <motion.div variants={staggerItem} className="mt-9 flex flex-wrap items-center gap-4">
            <Button href="#projects" icon={FiPlay}>
              View Projects
            </Button>
            <Button href={profile.cvPath} variant="outline" icon={FiDownload} download>
              Download Resume
            </Button>
          </motion.div>

          <motion.div
            variants={staggerItem}
            className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-4"
          >
            {profile.heroStats.map((stat) => (
              <div
                key={stat.label}
                className="glass-card card-ring rounded-2xl px-4 py-5 text-center"
              >
                <p className="font-display text-2xl md:text-3xl font-bold text-gradient">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-1.5 text-[11px] md:text-xs font-medium uppercase tracking-wide text-navy-500 dark:text-navy-300">
                  {stat.label}
                </p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.25 }}
          className="relative mx-auto w-full max-w-md lg:max-w-none"
        >
          <div className="absolute inset-0 -z-10 flex items-center justify-center">
            <div className="h-[420px] w-[420px] rounded-full bg-gradient-to-br from-forest-200/60 to-emerald-100/60 dark:from-forest-500/20 dark:to-emerald-500/10 blur-2xl" />
          </div>

          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
            className="relative"
          >
            <div className="rounded-[2rem] overflow-hidden shadow-lift ring-1 ring-white/30 dark:ring-white/10">
              <img
                src="/assets/profile/portrait.jpg"
                alt={`Portrait of ${profile.name}`}
                className="w-full h-auto"
                loading="eager"
                width="900"
                height="1100"
              />
            </div>

            <motion.div
              variants={fadeLeft}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.7 }}
              className="absolute -left-4 md:-left-10 top-10 glass-card rounded-2xl px-5 py-4 flex items-center gap-3"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-forest-500/15 text-forest-600 dark:text-forest-300">
                <FiAward className="text-xl" />
              </span>
              <div>
                <p className="font-display font-bold text-navy-950 dark:text-white">120+</p>
                <p className="text-xs text-navy-500 dark:text-navy-300">Projects Delivered</p>
              </div>
            </motion.div>

            <motion.div
              variants={fadeRight}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.85 }}
              className="absolute -right-4 md:-right-8 bottom-16 glass-card rounded-2xl px-5 py-4 flex items-center gap-3"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-300">
                <FiUsers className="text-xl" />
              </span>
              <div>
                <p className="font-display font-bold text-navy-950 dark:text-white">1M+</p>
                <p className="text-xs text-navy-500 dark:text-navy-300">Lives Touched</p>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        variants={blurReveal}
        initial="hidden"
        animate="visible"
        className="mt-16 flex justify-center"
      >
        <a
          href="#about"
          className="flex flex-col items-center gap-2 text-xs uppercase tracking-[0.25em] text-navy-400 dark:text-navy-400 hover:text-forest-500 transition-colors"
        >
          {profile.scrollHint}
          <motion.span animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 1.6 }}>
            <FiArrowDown />
          </motion.span>
        </a>
      </motion.div>
    </section>
  )
}
