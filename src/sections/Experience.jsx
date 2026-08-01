import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { FiBriefcase, FiCheckCircle } from 'react-icons/fi'
import { experience } from '../data/experience'
import { fadeLeft, fadeRight, viewportOnce } from '../utils/motion'
import SectionHeading from '../components/SectionHeading'

function TimelineCard({ item, side }) {
  const variants = side === 'left' ? fadeRight : fadeLeft
  return (
    <motion.div
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      className={`relative w-full lg:w-[calc(50%-2.5rem)] ${
        side === 'left' ? 'lg:mr-auto lg:text-right' : 'lg:ml-auto'
      }`}
    >
      <div className="glass-card card-ring rounded-2xl p-6 md:p-7">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 justify-between">
          <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide uppercase text-forest-600 dark:text-forest-300">
            <FiBriefcase /> {item.duration}
          </span>
        </div>
        <h3 className="mt-3 font-display text-xl font-bold text-navy-950 dark:text-white">
          {item.role}
        </h3>
        <p className="mt-1 font-medium text-forest-600 dark:text-forest-300">
          {item.company} <span className="text-navy-400 dark:text-navy-400">· {item.location}</span>
        </p>
        <p className="mt-3 text-sm text-navy-600 dark:text-navy-300 leading-relaxed">{item.summary}</p>

        <ul className={`mt-4 space-y-1.5 ${side === 'left' ? 'lg:text-right' : ''}`}>
          {item.responsibilities.map((r, i) => (
            <li key={i} className={`flex gap-2 text-sm text-navy-600 dark:text-navy-300 ${side === 'left' ? 'lg:justify-end' : ''}`}>
              {side !== 'left' && <FiCheckCircle className="mt-0.5 shrink-0 text-emerald-500" />}
              <span>{r}</span>
              {side === 'left' && <FiCheckCircle className="mt-0.5 shrink-0 text-emerald-500" />}
            </li>
          ))}
        </ul>

        <div className={`mt-5 flex flex-wrap gap-2 ${side === 'left' ? 'lg:justify-end' : ''}`}>
          {item.achievements.map((a, i) => (
            <span
              key={i}
              className="rounded-full bg-forest-50 dark:bg-forest-500/10 px-3 py-1 text-xs font-medium text-forest-700 dark:text-forest-200 ring-1 ring-forest-200/70 dark:ring-forest-500/20"
            >
              {a}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

export default function Experience() {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 70%'],
  })
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <section id="experience" className="relative py-20 md:py-28 bg-mist dark:bg-navy-900/40" aria-label="Career timeline">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Career Journey"
          title={
            <>
              Fifteen years of <span className="text-gradient">purposeful progress</span>
            </>
          }
          subtitle="From field operations to board-level CSR leadership — each chapter built on community trust and measurable outcomes."
        />

        <div ref={containerRef} className="relative mt-16">
          <div className="absolute left-5 top-0 bottom-0 w-px bg-navy-200/60 dark:bg-navy-700/60 lg:left-1/2 lg:-translate-x-1/2" />
          <motion.div
            style={{ scaleY: lineScale }}
            className="absolute left-5 top-0 bottom-0 w-px origin-top bg-gradient-to-b from-navy-600 via-forest-500 to-emerald-400 lg:left-1/2 lg:-translate-x-1/2"
          />

          <div className="space-y-12 lg:space-y-20">
            {experience.map((item, i) => {
              const side = i % 2 === 0 ? 'left' : 'right'
              return (
                <div key={item.company + item.role} className="relative">
                  <span className="absolute left-5 top-7 -translate-x-1/2 flex h-5 w-5 items-center justify-center lg:left-1/2">
                    <span className="absolute h-5 w-5 rounded-full bg-forest-500/30 animate-ping" />
                    <span className="relative h-3 w-3 rounded-full bg-gradient-to-br from-forest-500 to-emerald-400 ring-4 ring-white dark:ring-navy-950" />
                  </span>
                  <TimelineCard item={item} side={side} />
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
