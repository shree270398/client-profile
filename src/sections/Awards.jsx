import { motion } from 'framer-motion'
import { FiAward, FiCalendar } from 'react-icons/fi'
import { awards } from '../data/accolades'
import { stagger, staggerItem, viewportOnce } from '../utils/motion'
import SectionHeading from '../components/SectionHeading'

export default function Awards() {
  return (
    <section id="awards" className="relative py-20 md:py-28" aria-label="Awards and recognition">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Awards & Recognition"
          title={
            <>
              Honoured to be <span className="text-gradient">recognised</span>
            </>
          }
          subtitle="External validation of work we believe in — from national bodies and global institutions."
        />

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-14 grid gap-6 md:grid-cols-2"
        >
          {awards.map((award) => (
            <motion.article
              key={award.title}
              variants={staggerItem}
              className="glass-card card-ring group overflow-hidden rounded-3xl md:flex"
            >
              <div className="relative overflow-hidden md:w-2/5 shrink-0">
                <img
                  src={award.image}
                  alt={award.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                  width="1000"
                  height="760"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/50 to-transparent" />
                <span className="absolute left-4 top-4 rounded-full bg-white/85 backdrop-blur px-3 py-1 text-xs font-bold text-navy-900">
                  {award.year}
                </span>
              </div>
              <div className="p-6 md:p-7 flex-1">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-navy-700 to-forest-600 text-white shadow-soft">
                  <FiAward className="text-lg" />
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-navy-950 dark:text-white">
                  {award.title}
                </h3>
                <p className="mt-1 flex items-center gap-1.5 text-sm font-medium text-forest-600 dark:text-forest-300">
                  <FiCalendar className="text-xs" /> {award.organization}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-navy-600 dark:text-navy-300">
                  {award.description}
                </p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
