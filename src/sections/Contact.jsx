import { useState } from 'react'
import { motion } from 'framer-motion'
import emailjs from '@emailjs/browser'
import { FiMail, FiPhone, FiLinkedin, FiMapPin, FiSend, FiCheckCircle, FiAlertCircle, FiLoader } from 'react-icons/fi'
import { profile } from '../data/profile'
import { EMAILJS } from '../config/emailjs'
import { fadeRight, stagger, staggerItem, viewportOnce } from '../utils/motion'
import SectionHeading from '../components/SectionHeading'

const infoCards = [
  { icon: FiMail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  { icon: FiPhone, label: 'Phone', value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, '')}` },
  { icon: FiLinkedin, label: 'LinkedIn', value: profile.linkedinHandle, href: profile.linkedin },
  { icon: FiMapPin, label: 'Location', value: profile.location, href: null },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState(null)
  const [sending, setSending] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSending(true)
    setStatus(null)
    try {
      await emailjs.send(
        EMAILJS.serviceId,
        EMAILJS.templateId,
        {
          from_name: form.name,
          reply_to: form.email,
          subject: form.subject,
          message: form.message,
          to_name: profile.name,
        },
        { publicKey: EMAILJS.publicKey }
      )
      setStatus({ type: 'success', text: 'Message sent. I will get back to you shortly.' })
      setForm({ name: '', email: '', subject: '', message: '' })
    } catch (err) {
      console.error(err)
      setStatus({ type: 'error', text: 'Something went wrong. Please try again or email me directly.' })
    } finally {
      setSending(false)
    }
  }

  const inputCls =
    'w-full rounded-xl border border-navy-200/80 dark:border-navy-700 bg-white/70 dark:bg-white/5 px-4 py-3.5 text-sm text-navy-900 dark:text-white placeholder:text-navy-400 transition focus:border-forest-400 focus:outline-none focus:ring-2 focus:ring-forest-400/30'

  return (
    <section id="contact" className="relative overflow-hidden py-20 md:py-28" aria-label="Contact">
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute top-1/4 -left-40 h-[420px] w-[420px] rounded-full bg-forest-200/50 dark:bg-forest-500/10 blur-[120px]" />
        <div className="absolute bottom-0 -right-40 h-[420px] w-[420px] rounded-full bg-navy-200/50 dark:bg-navy-600/20 blur-[120px]" />
      </div>

      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Get in Touch"
          title={
            <>
              Let&apos;s build impact <span className="text-gradient">together</span>
            </>
          }
          subtitle="Partnerships, speaking engagements, advisory or a conversation about social change."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="space-y-4"
          >
            {infoCards.map((card) => {
              const Icon = card.icon
              const inner = (
                <div className="glass-card card-ring flex items-center gap-4 rounded-2xl p-5">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-navy-700 to-forest-600 text-white shadow-soft">
                    <Icon className="text-lg" />
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-wide text-navy-500 dark:text-navy-300">
                      {card.label}
                    </p>
                    <p className="mt-0.5 font-medium text-navy-900 dark:text-white">{card.value}</p>
                  </div>
                </div>
              )
              return (
                <motion.div key={card.label} variants={staggerItem}>
                  {card.href ? (
                    <a href={card.href} target={card.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="block">
                      {inner}
                    </a>
                  ) : (
                    inner
                  )}
                </motion.div>
              )
            })}

            <div className="rounded-2xl bg-navy-950 p-6 text-navy-200">
              <p className="font-display text-lg font-semibold text-white">Open to opportunities</p>
              <p className="mt-2 text-sm leading-relaxed">
                Currently available for advisory roles, speaking at industry forums, and high-impact
                CSR leadership opportunities.
              </p>
            </div>
          </motion.div>

          <motion.form
            variants={fadeRight}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            onSubmit={handleSubmit}
            className="glass-card card-ring rounded-3xl p-7 md:p-9"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="mb-2 block text-sm font-medium text-navy-800 dark:text-navy-100">
                  Full Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Jane Doe"
                  className={inputCls}
                />
              </div>
              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-medium text-navy-800 dark:text-navy-100">
                  Email Address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="jane@company.com"
                  className={inputCls}
                />
              </div>
            </div>

            <div className="mt-5">
              <label htmlFor="subject" className="mb-2 block text-sm font-medium text-navy-800 dark:text-navy-100">
                Subject
              </label>
              <input
                id="subject"
                name="subject"
                type="text"
                required
                value={form.subject}
                onChange={handleChange}
                placeholder="Partnership, speaking, advisory…"
                className={inputCls}
              />
            </div>

            <div className="mt-5">
              <label htmlFor="message" className="mb-2 block text-sm font-medium text-navy-800 dark:text-navy-100">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows="5"
                value={form.message}
                onChange={handleChange}
                placeholder="Tell me about the impact you want to create…"
                className={`${inputCls} resize-none`}
              />
            </div>

            <motion.button
              type="submit"
              disabled={sending}
              whileTap={{ scale: 0.98 }}
              className="mt-7 inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-navy-800 via-navy-700 to-forest-600 px-7 py-4 font-semibold text-white shadow-lift transition hover:shadow-glow disabled:cursor-not-allowed disabled:opacity-70"
            >
              {sending ? (
                <>
                  <FiLoader className="animate-spin" /> Sending…
                </>
              ) : (
                <>
                  <FiSend /> Send Message
                </>
              )}
            </motion.button>

            {status && (
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`mt-5 flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-medium ${
                  status.type === 'success'
                    ? 'bg-forest-50 text-forest-700 ring-1 ring-forest-200 dark:bg-forest-500/10 dark:text-forest-300 dark:ring-forest-500/20'
                    : 'bg-red-50 text-red-600 ring-1 ring-red-200 dark:bg-red-500/10 dark:text-red-300 dark:ring-red-500/20'
                }`}
              >
                {status.type === 'success' ? <FiCheckCircle /> : <FiAlertCircle />}
                {status.text}
              </motion.p>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  )
}
