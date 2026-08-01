import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { FiChevronDown, FiFlag } from 'react-icons/fi'
import { journey } from '../data/impact'
import { fadeLeft, viewportOnce } from '../utils/motion'
import SectionHeading from '../components/SectionHeading'

export default function Journey() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 75%'] })
  const scale = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <section id="journey" className="relative py-20 md:py-28" aria-label="Impact journey">
      <div className="mx-auto max-w-4xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Interactive Journey"
          title={
            <>
              From field worker to <span className="text-gradient">boardroom leader</span>
            </>
          }
          subtitle="An evolution guided by one north star: communities first, always."
        />

        <div ref={ref} className="relative mt-16">
          <div className="absolute left-6 top-0 bottom-0 w-px bg-navy-200/60 dark:bg-navy-700/60" />
          <motion.div
            style={{ scaleY: scale }}
            className="absolute left-6 top-0 bottom-0 w-px origin-top bg-gradient-to-b from-navy-600 via-forest-500 to-emerald-400"
          />

          <div className="space-y-10">
            {journey.map((step, i) => (
              <motion.div
                key={step.title}
                variants={fadeLeft}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
                className="relative pl-20"
              >
                <span className="absolute left-6 top-3 -translate-x-1/2 flex h-5 w-5 items-center justify-center">
                  <span
                    className={`absolute h-5 w-5 rounded-full animate-ping ${
                      step.current ? 'bg-emerald-400/40' : 'bg-forest-500/25'
                    }`}
                  />
                  <span
                    className={`relative h-3.5 w-3.5 rounded-full ring-4 ring-cream dark:ring-navy-950 ${
                      step.current
                        ? 'bg-gradient-to-br from-emerald-400 to-forest-500'
                        : 'bg-gradient-to-br from-navy-500 to-forest-500'
                    }`}
                  />
                </span>

                <div
                  className={`glass-card card-ring rounded-2xl p-6 md:p-7 ${
                    step.current
                      ? 'border-emerald-400/40 shadow-glow'
                      : ''
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-3">
                    <span
                      className={`rounded-full px-3 py-1 font-display text-sm font-bold ${
                        step.current
                          ? 'bg-emerald-500/15 text-emerald-500'
                          : 'bg-navy-700/10 dark:bg-navy-400/10 text-navy-700 dark:text-navy-200'
                      }`}
                    >
                      {step.year}
                    </span>
                    {step.current && (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-forest-600 to-emerald-500 px-3 py-1 text-xs font-semibold text-white">
                        <FiFlag /> Current
                      </span>
                    )}
                    <h3 className="font-display text-lg md:text-xl font-bold text-navy-950 dark:text-white">
                      {step.title}
                    </h3>
                  </div>
                  <p className="mt-1.5 text-sm font-medium text-forest-600 dark:text-forest-300">
                    {step.subtitle}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-navy-600 dark:text-navy-300">
                    {step.text}
                  </p>
                </div>

                {i < journey.length - 1 && (
                  <motion.span
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                    className="absolute left-6 -bottom-9 -translate-x-1/2 text-navy-300 dark:text-navy-500"
                    aria-hidden
                  >
                    <FiChevronDown className="text-xl" />
                  </motion.span>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
