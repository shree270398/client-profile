import { Swiper, SwiperSlide } from 'swiper/react'
import { Pagination, Navigation, Autoplay } from 'swiper/modules'
import { motion } from 'framer-motion'
import { FiAward, FiArrowRight, FiArrowLeft } from 'react-icons/fi'
import { certifications } from '../data/accolades'
import { viewportOnce } from '../utils/motion'
import SectionHeading from '../components/SectionHeading'
import 'swiper/css'
import 'swiper/css/pagination'
import 'swiper/css/navigation'

export default function Certifications() {
  return (
    <section id="certifications" className="relative py-20 md:py-28 bg-mist dark:bg-navy-900/40 overflow-hidden" aria-label="Certifications">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.7 }}
        >
          <SectionHeading
            eyebrow="Certifications"
            title={
              <>
                Credentials that <span className="text-gradient">back the craft</span>
              </>
            }
            subtitle="Continuous learning keeps my practice rigorous, current and globally benchmarked."
          />
        </motion.div>

        <div className="relative mt-14">
          <Swiper
            modules={[Pagination, Navigation, Autoplay]}
            spaceBetween={24}
            slidesPerView={1}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            autoplay={{ delay: 3200, disableOnInteraction: false, pauseOnMouseEnter: true }}
            pagination={{ clickable: true, el: '.cert-pagination' }}
            navigation={{ nextEl: '.cert-next', prevEl: '.cert-prev' }}
            className="cert-carousel"
          >
            {certifications.map((cert) => (
              <SwiperSlide key={cert.title} className="!h-auto">
                <motion.article
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={viewportOnce}
                  transition={{ duration: 0.6 }}
                  className="glass-card card-ring group h-full overflow-hidden rounded-3xl"
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={cert.image}
                      alt={`${cert.title} certificate`}
                      className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                      width="1000"
                      height="760"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-950/60 via-transparent to-transparent" />
                    <span className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-xl bg-white/85 backdrop-blur text-navy-900">
                      <FiAward className="text-lg" />
                    </span>
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-base font-bold text-navy-950 dark:text-white">
                      {cert.title}
                    </h3>
                    <p className="mt-1.5 text-sm font-medium text-forest-600 dark:text-forest-300">
                      {cert.issuer}
                    </p>
                    <p className="mt-2 text-xs text-navy-400 dark:text-navy-400">{cert.year}</p>
                  </div>
                </motion.article>
              </SwiperSlide>
            ))}
          </Swiper>

          <div className="mt-8 flex items-center justify-between">
            <div className="cert-pagination flex items-center gap-2" />
            <div className="flex items-center gap-3">
              <button
                className="cert-prev flex h-11 w-11 items-center justify-center rounded-full border border-navy-200 dark:border-navy-700 text-navy-700 dark:text-navy-200 transition hover:border-forest-500 hover:text-forest-600"
                aria-label="Previous certifications"
              >
                <FiArrowLeft />
              </button>
              <button
                className="cert-next flex h-11 w-11 items-center justify-center rounded-full border border-navy-200 dark:border-navy-700 text-navy-700 dark:text-navy-200 transition hover:border-forest-500 hover:text-forest-600"
                aria-label="Next certifications"
              >
                <FiArrowRight />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
