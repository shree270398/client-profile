import { motion } from 'framer-motion'
import { FiDownload, FiEye, FiFileText } from 'react-icons/fi'
import { profile } from '../data/profile'
import { fadeUp, viewportOnce } from '../utils/motion'
import SectionHeading from '../components/SectionHeading'

export default function Resume() {
  return (
    <section id="resume" className="relative py-20 md:py-28" aria-label="Resume">
      <div className="mx-auto max-w-5xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Resume"
          title={
            <>
              My story, <span className="text-gradient">one page at a time</span>
            </>
          }
          subtitle="A concise record of roles, results and recognitions. Download a copy or preview it below."
        />

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-14"
        >
          <div className="overflow-hidden rounded-[1.75rem] shadow-lift ring-1 ring-navy-200/50 dark:ring-navy-700 bg-white dark:bg-navy-900">
            <div className="glass flex items-center gap-3 border-b border-navy-100 dark:border-navy-700 px-5 py-3.5">
              <div className="flex gap-1.5">
                <span className="h-3 w-3 rounded-full bg-red-400" />
                <span className="h-3 w-3 rounded-full bg-amber-400" />
                <span className="h-3 w-3 rounded-full bg-emerald-400" />
              </div>
              <span className="ml-2 flex items-center gap-2 text-sm font-medium text-navy-500 dark:text-navy-300">
                <FiFileText /> {profile.name} — Resume.pdf
              </span>
              <a
                href={profile.cvPath}
                download
                className="ml-auto inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-navy-800 to-forest-600 px-4 py-2 text-xs font-semibold text-white shadow-soft transition hover:shadow-glow"
              >
                <FiDownload /> Download
              </a>
            </div>
            <div className="relative">
              <iframe
                src={`${profile.cvPath}#toolbar=0&view=FitH`}
                title={`${profile.name} Resume PDF`}
                className="h-[560px] w-full bg-white dark:bg-navy-900 md:h-[640px]"
                loading="lazy"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-white dark:from-navy-900 to-transparent" />
            </div>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={profile.cvPath}
              download
              className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-navy-800 via-navy-700 to-forest-600 px-7 py-3.5 font-semibold text-white shadow-lift transition hover:shadow-glow hover:-translate-y-0.5"
            >
              <FiDownload /> Download Resume
            </a>
            <a
              href={profile.cvPath}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full border border-navy-200 dark:border-navy-700 px-7 py-3.5 font-semibold text-navy-800 dark:text-white transition hover:border-forest-500 hover:text-forest-600 dark:hover:text-forest-300"
            >
              <FiEye /> Open in New Tab
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
