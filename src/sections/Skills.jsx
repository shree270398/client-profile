import { motion } from 'framer-motion'
import { FiCompass, FiLayers, FiUsers } from 'react-icons/fi'
import { skills } from '../data/accolades'
import { stagger, staggerItem, viewportOnce } from '../utils/motion'
import SectionHeading from '../components/SectionHeading'

const icons = {
  'Strategy & Governance': FiCompass,
  'Program Management': FiLayers,
  'People & Partnerships': FiUsers,
}

export default function Skills() {
  return (
    <section id="skills" className="relative py-20 md:py-28" aria-label="Professional skills">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Professional Skills"
          title={
            <>
              A toolkit built for <span className="text-gradient">impact</span>
            </>
          }
          subtitle="Strategy, delivery and people leadership — honed across 120+ programs and 15 years."
        />

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-14 grid gap-6 md:grid-cols-3"
        >
          {skills.map((group) => {
            const Icon = icons[group.group]
            return (
              <motion.div
                key={group.group}
                variants={staggerItem}
                className="glass-card card-ring rounded-3xl p-7 md:p-8"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-navy-700 to-forest-600 text-white shadow-soft">
                  <Icon className="text-xl" />
                </span>
                <h3 className="mt-5 font-display text-lg font-bold text-navy-950 dark:text-white">
                  {group.group}
                </h3>
                <div className="mt-5 flex flex-wrap gap-2.5">
                  {group.items.map((skill, j) => (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0, scale: 0.85 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.05 * j, duration: 0.4 }}
                      className="cursor-default rounded-full border border-navy-200/70 dark:border-navy-700 bg-white/60 dark:bg-white/5 px-4 py-2 text-sm font-medium text-navy-700 dark:text-navy-100 shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:border-forest-400 hover:bg-forest-50 hover:text-forest-700 dark:hover:bg-forest-500/10 dark:hover:text-forest-300"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
