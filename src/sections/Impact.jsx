import { motion } from 'framer-motion'
import { FaProjectDiagram, FaUsers, FaSchool, FaHome, FaTree, FaHeartbeat, FaHandshake, FaHandsHelping, FaAward } from 'react-icons/fa'
import { impactStats } from '../data/impact'
import { stagger, staggerItem, viewportOnce } from '../utils/motion'
import SectionHeading from '../components/SectionHeading'
import Counter from '../components/Counter'

const icons = {
  project: FaProjectDiagram,
  people: FaUsers,
  school: FaSchool,
  village: FaHome,
  tree: FaTree,
  health: FaHeartbeat,
  hands: FaHandshake,
  volunteer: FaHandsHelping,
  years: FaAward,
}

export default function Impact() {
  return (
    <section id="impact" className="relative overflow-hidden py-20 md:py-28 bg-navy-950" aria-label="Impact dashboard">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 grid-pattern opacity-40" />
        <div className="absolute -top-48 right-0 h-[500px] w-[500px] rounded-full bg-forest-500/15 blur-[130px]" />
        <div className="absolute bottom-0 -left-48 h-[500px] w-[500px] rounded-full bg-navy-500/20 blur-[130px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          dark
          eyebrow="Impact Dashboard"
          title={
            <>
              Numbers that <span className="text-gradient">speak for themselves</span>
            </>
          }
          subtitle="Every metric below is reported, audited and traced back to a community we serve."
        />

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-3 xl:grid-cols-3"
        >
          {impactStats.map((stat) => {
            const Icon = icons[stat.icon]
            return (
              <motion.div
                key={stat.label}
                variants={staggerItem}
                className="glass-card rounded-2xl p-6 md:p-7 text-center bg-white/5 dark:bg-white/5"
              >
                <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-forest-500/30 to-emerald-500/20 text-emerald-300 ring-1 ring-emerald-400/20">
                  <Icon className="text-xl" />
                </span>
                <p className="mt-5 font-display text-3xl md:text-4xl font-bold text-white">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-2 text-xs md:text-sm font-medium text-navy-200">{stat.label}</p>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
