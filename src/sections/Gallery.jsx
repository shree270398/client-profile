import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FiZoomIn, FiMapPin } from 'react-icons/fi'
import { galleryCategories, galleryImages } from '../data/gallery'
import { galleryBus, GALLERY_FILTER_EVENT } from '../utils/events'
import { viewportOnce } from '../utils/motion'
import SectionHeading from '../components/SectionHeading'
import Lightbox from '../components/Lightbox'

export default function Gallery() {
  const [category, setCategory] = useState('all')
  const [lightboxIndex, setLightboxIndex] = useState(null)

  useEffect(() => {
    const handler = (e) => setCategory(e.detail.category)
    galleryBus.addEventListener(GALLERY_FILTER_EVENT, handler)
    return () => galleryBus.removeEventListener(GALLERY_FILTER_EVENT, handler)
  }, [])

  const images = useMemo(
    () =>
      category === 'all'
        ? galleryImages
        : galleryImages.filter((img) => img.category === category),
    [category]
  )

  return (
    <section id="gallery" className="relative py-20 md:py-28 bg-mist dark:bg-navy-900/40" aria-label="Gallery">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Gallery"
          title={
            <>
              Moments that <span className="text-gradient">matter</span>
            </>
          }
          subtitle="Ground truth from the field — click any image to view full-screen."
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.6 }}
          className="mt-10 flex flex-wrap justify-center gap-2.5"
          role="tablist"
          aria-label="Gallery categories"
        >
          {galleryCategories.map((cat) => (
            <button
              key={cat.id}
              role="tab"
              aria-selected={category === cat.id}
              onClick={() => setCategory(cat.id)}
              className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300 ${
                category === cat.id
                  ? 'text-white'
                  : 'text-navy-600 dark:text-navy-300 hover:text-navy-900 dark:hover:text-white'
              }`}
            >
              {category === cat.id && (
                <motion.span
                  layoutId="gallery-pill"
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-navy-800 to-forest-600 shadow-soft"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                />
              )}
              <span className="relative z-10">{cat.label}</span>
            </button>
          ))}
        </motion.div>

        <motion.div
          layout
          className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
        >
          <AnimatePresence mode="popLayout">
            {images.map((img, i) => (
              <motion.button
                layout
                key={img.src}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                onClick={() => setLightboxIndex(i)}
                className="group relative overflow-hidden rounded-2xl text-left shadow-soft focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                aria-label={`Open image: ${img.title}`}
              >
                <img
                  src={img.src}
                  alt={img.title}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  loading="lazy"
                  width="1200"
                  height="800"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-navy-950/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="absolute inset-x-0 bottom-0 translate-y-4 p-5 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  <p className="font-display font-semibold text-white">{img.title}</p>
                  {img.location && (
                    <p className="mt-1 flex items-center gap-1 text-xs text-navy-200">
                      <FiMapPin /> {img.location}
                    </p>
                  )}
                </div>
                <span className="absolute right-4 top-4 flex h-9 w-9 scale-50 items-center justify-center rounded-full bg-white/20 text-white opacity-0 backdrop-blur transition-all duration-500 group-hover:scale-100 group-hover:opacity-100">
                  <FiZoomIn />
                </span>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {lightboxIndex !== null && (
          <Lightbox
            images={images}
            index={lightboxIndex}
            onNavigate={setLightboxIndex}
            onClose={() => setLightboxIndex(null)}
          />
        )}
      </AnimatePresence>
    </section>
  )
}
