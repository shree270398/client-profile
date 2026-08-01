import { useCallback, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FiX, FiChevronLeft, FiChevronRight } from 'react-icons/fi'

export default function Lightbox({ images, index, onClose, onNavigate }) {
  const current = images[index]

  const prev = useCallback(
    () => onNavigate((index - 1 + images.length) % images.length),
    [index, images.length, onNavigate]
  )
  const next = useCallback(
    () => onNavigate((index + 1) % images.length),
    [index, images.length, onNavigate]
  )

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose, prev, next])

  if (!current) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[80] flex items-center justify-center bg-navy-950/92 backdrop-blur-xl p-4 md:p-10"
        onClick={onClose}
        role="dialog"
        aria-modal="true"
        aria-label={current.title}
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur transition hover:bg-white/20"
          aria-label="Close lightbox"
        >
          <FiX className="text-xl" />
        </button>

        <button
          onClick={(e) => {
            e.stopPropagation()
            prev()
          }}
          className="absolute left-3 md:left-8 top-1/2 -translate-y-1/2 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur transition hover:bg-white/20"
          aria-label="Previous image"
        >
          <FiChevronLeft className="text-2xl" />
        </button>

        <button
          onClick={(e) => {
            e.stopPropagation()
            next()
          }}
          className="absolute right-3 md:right-8 top-1/2 -translate-y-1/2 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur transition hover:bg-white/20"
          aria-label="Next image"
        >
          <FiChevronRight className="text-2xl" />
        </button>

        <motion.figure
          key={index}
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.96 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-5xl w-full"
          onClick={(e) => e.stopPropagation()}
        >
          <img
            src={current.src}
            alt={current.title}
            className="w-full max-h-[72vh] object-contain rounded-2xl shadow-lift"
            loading="eager"
          />
          <figcaption className="mt-5 flex items-center justify-between gap-4">
            <div>
              <p className="font-display text-lg md:text-xl font-semibold text-white">{current.title}</p>
              {current.location && (
                <p className="mt-1 text-sm text-navy-200">{current.location}</p>
              )}
            </div>
            <span className="rounded-full bg-white/10 px-4 py-1.5 text-sm text-navy-100">
              {index + 1} / {images.length}
            </span>
          </figcaption>
        </motion.figure>
      </motion.div>
    </AnimatePresence>
  )
}
