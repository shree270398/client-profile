import { motion } from 'framer-motion'
import { FiMapPin, FiClock, FiGrid, FiTarget } from 'react-icons/fi'
import { projects } from '../data/projects'
import { setGalleryFilter } from '../utils/events'
import { stagger, staggerItem, viewportOnce } from '../utils/motion'
import SectionHeading from '../components/SectionHeading'

const galleryMap = {
  Education: 'education',
  Healthcare: 'healthcare',
  WASH: 'environment',
  Energy: 'environment',
  Livelihood: 'conferences',
  Empowerment: 'women-empowerment',
  Environment: 'environment',
}

function ProjectCard({ project }) {
  return (
    <motion.article variants={staggerItem} className="glass-card card-ring group overflow-hidden rounded-3xl">
      <div className="relative overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="aspect-[3/2] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          loading="lazy"
          width="1200"
          height="800"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-transparent opacity-80" />
        <span className="absolute left-4 top-4 rounded-full bg-white/85 backdrop-blur px-3 py-1 text-xs font-semibold text-navy-900">
          {project.category}
        </span>
        <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
          <span className="flex items-center gap-1.5 text-xs text-white/90">
            <FiMapPin /> {project.location}
          </span>
          <span className="flex items-center gap-1.5 text-xs text-white/90">
            <FiClock /> {project.duration}
          </span>
        </div>
      </div>

      <div className="p-6 md:p-7">
        <h3 className="font-display text-lg md:text-xl font-bold text-navy-950 dark:text-white transition-colors group-hover:text-forest-600 dark:group-hover:text-forest-300">
          {project.title}
        </h3>
        <p className="mt-3 flex items-start gap-2 text-sm text-navy-600 dark:text-navy-300">
          <FiTarget className="mt-0.5 shrink-0 text-forest-500" />
          <span>{project.objective}</span>
        </p>

        <div className="mt-5 grid grid-cols-2 gap-2.5">
          {Object.entries(project.impact).slice(0, 4).map(([key, value]) => (
            <div key={key} className="rounded-xl bg-forest-50/70 dark:bg-forest-500/10 px-3 py-2.5">
              <p className="font-display text-sm font-bold text-gradient">{value}</p>
              <p className="text-[10px] uppercase tracking-wide text-navy-500 dark:text-navy-400">
                {key.replace(/_/g, ' ')}
              </p>
            </div>
          ))}
        </div>

        <button
          onClick={() => setGalleryFilter(galleryMap[project.category] || 'all')}
          className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full border border-navy-200 dark:border-navy-700 px-5 py-2.5 text-sm font-semibold text-navy-800 dark:text-white transition hover:border-forest-500 hover:text-forest-600 dark:hover:text-forest-300"
        >
          <FiGrid /> View Gallery
        </button>
      </div>
    </motion.article>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="relative py-20 md:py-28 bg-mist dark:bg-navy-900/40" aria-label="Featured projects">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Featured Projects"
          title={
            <>
              Programs that <span className="text-gradient">moved the needle</span>
            </>
          }
          subtitle="A selection of flagship initiatives — designed for scale, governed for accountability, and measured for real change."
        />

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3"
        >
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
