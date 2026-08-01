import { motion } from 'framer-motion'
import { FiTarget, FiEye } from 'react-icons/fi'
import { profile } from '../data/profile'
import { fadeUp, fadeLeft, fadeRight, stagger, viewportOnce } from '../utils/motion'
import SectionHeading from '../components/SectionHeading'
import Counter from '../components/Counter'

export default function About() {
  return (
    <section id="about" className="relative py-20 md:py-28" aria-label="About">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-16">
          <motion.div
            variants={fadeRight}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="relative order-2 lg:order-1"
          >
            <div className="absolute -top-6 -left-6 h-40 w-40 rounded-3xl bg-gradient-to-br from-forest-200 to-emerald-100 dark:from-forest-500/20 dark:to-emerald-500/10 -z-10" />
            <div className="absolute -bottom-6 -right-6 h-40 w-40 rounded-3xl bg-gradient-to-br from-navy-200 to-navy-100 dark:from-navy-600/20 dark:to-navy-500/10 -z-10" />
            <div className="overflow-hidden rounded-[2rem] shadow-lift ring-1 ring-white/30 dark:ring-white/10">
              <img
                src="/assets/profile/portrait-alt.jpg"
                alt={`${profile.name} at a community site visit`}
                className="w-full h-auto transition-transform duration-700 hover:scale-105"
                loading="lazy"
                width="900"
                height="1100"
              />
            </div>
            <div className="absolute -bottom-6 left-6 md:left-10 glass-card rounded-2xl px-6 py-5">
              <p className="font-display text-3xl font-bold text-gradient">
                <Counter value={15} suffix="+" />
              </p>
              <p className="mt-1 text-sm text-navy-500 dark:text-navy-300">
                Years serving communities
              </p>
            </div>
          </motion.div>

          <motion.div
            variants={fadeLeft}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="order-1 lg:order-2"
          >
            <SectionHeading
              align="left"
              eyebrow="About Me"
              title={
                <>
                  A leader who measures success by{' '}
                  <span className="text-gradient">lives transformed</span>
                </>
              }
              className="mb-0"
            />
            <div className="mt-7 space-y-4 text-navy-600 dark:text-navy-200 leading-relaxed">
              {profile.bio.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="mt-9 grid gap-4 sm:grid-cols-2"
            >
              <div className="glass-card card-ring rounded-2xl p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-700/10 dark:bg-navy-400/10 text-navy-700 dark:text-navy-200">
                  <FiTarget className="text-xl" />
                </span>
                <h3 className="mt-4 font-display font-semibold text-navy-950 dark:text-white">Mission</h3>
                <p className="mt-2 text-sm text-navy-500 dark:text-navy-300">{profile.missionStatement}</p>
              </div>
              <div className="glass-card card-ring rounded-2xl p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-forest-500/10 text-forest-600 dark:text-forest-300">
                  <FiEye className="text-xl" />
                </span>
                <h3 className="mt-4 font-display font-semibold text-navy-950 dark:text-white">Vision</h3>
                <p className="mt-2 text-sm text-navy-500 dark:text-navy-300">{profile.visionStatement}</p>
              </div>
            </motion.div>

            <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewportOnce} className="mt-8">
              <h4 className="text-sm font-semibold uppercase tracking-widest text-navy-500 dark:text-navy-300">
                Core Values
              </h4>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {profile.values.map((value, i) => (
                  <motion.span
                    key={value}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.08 * i, duration: 0.4 }}
                    className="rounded-full border border-navy-200/70 dark:border-navy-700 bg-white/50 dark:bg-white/5 px-4 py-2 text-sm font-medium text-navy-700 dark:text-navy-100"
                  >
                    {value}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
