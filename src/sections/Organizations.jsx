import { motion } from 'framer-motion'
import { organizations } from '../data/accolades'
import { viewportOnce } from '../utils/motion'
import SectionHeading from '../components/SectionHeading'

function Row({ items, reverse = false }) {
  const doubled = [...items, ...items]
  return (
    <div className="marquee-mask overflow-hidden">
      <div
        className={`flex w-max items-center gap-6 py-2 ${
          reverse ? 'animate-marquee-reverse' : 'animate-marquee'
        }`}
      >
        {doubled.map((org, i) => (
          <div
            key={`${org.name}-${i}`}
            className="flex items-center justify-center rounded-2xl border border-navy-100 shadow-soft bg-white/90 px-7 py-3.5 opacity-80 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-300"
            title={org.name}
          >
            <img src={org.logo} alt={`${org.name} logo`} className="h-12 w-auto max-w-[8.5rem] object-contain" loading="lazy" width="520" height="200" />
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Organizations() {
  const half = Math.ceil(organizations.length / 2)
  return (
    <section id="organizations" className="relative py-20 md:py-24 bg-mist dark:bg-navy-900/40" aria-label="Organizations worked with">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.7 }}
        >
          <SectionHeading
            eyebrow="Trusted Partnerships"
            title={
              <>
                Organisations I&apos;ve <span className="text-gradient">worked with</span>
              </>
            }
            subtitle="Cross-sector partnerships that multiply impact — corporates, foundations, government and civil society."
          />
        </motion.div>

        <div className="mt-12 space-y-4">
          <Row items={organizations.slice(0, half)} />
          <Row items={organizations.slice(half)} reverse />
        </div>
      </div>
    </section>
  )
}
