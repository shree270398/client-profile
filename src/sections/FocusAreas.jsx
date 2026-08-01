import { motion } from 'framer-motion'
import { focusAreas } from '../data/focusAreas'
import { stagger, staggerItem, viewportOnce } from '../utils/motion'
import SectionHeading from '../components/SectionHeading'

export default function FocusAreas() {
  return (
    <section id="focus" className="relative py-20 md:py-28" aria-label="CSR focus areas">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Focus Areas"
          title={
            <>
              Where I create <span className="text-gradient">the most impact</span>
            </>
          }
          subtitle="A decade-and-a-half across ten interlocking pillars of corporate social responsibility."
        />

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5"
        >
          {focusAreas.map((area, i) => {
            const Icon = area.icon
            return (
              <motion.article
                key={area.title}
                variants={staggerItem}
                className={`glass-card card-ring group rounded-2xl p-6 ${
                  i % 5 === 0 ? 'xl:col-span-1' : ''
                }`}
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-navy-700 to-forest-600 text-white shadow-soft transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                  <Icon className="text-xl" />
                </span>
                <h3 className="mt-5 font-display text-base font-semibold text-navy-950 dark:text-white">
                  {area.title}
                </h3>
                <p className="mt-2 text-[13px] leading-relaxed text-navy-500 dark:text-navy-300">
                  {area.blurb}
                </p>
              </motion.article>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
