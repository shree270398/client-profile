import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FiMenu, FiX, FiSun, FiMoon } from 'react-icons/fi'
import { navLinks } from '../data/profile'
import useScrollSpy from '../hooks/useScrollSpy'
import Logo from './Logo'

const ids = navLinks.map((l) => l.id)

export default function Navbar({ theme, setTheme }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const active = useScrollSpy(ids)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'glass shadow-soft'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <nav
          className="mx-auto flex max-w-7xl items-center justify-between px-5 lg:px-8 py-3.5"
          aria-label="Primary"
        >
          <Logo />

          <ul className="hidden xl:flex items-center gap-1">
            {navLinks.map((link) => (
              <li key={link.id} className="relative">
                <a
                  href={`#${link.id}`}
                  className={`relative z-10 rounded-full px-3.5 py-2 text-sm font-medium transition-colors duration-300 ${
                    active === link.id
                      ? 'text-white'
                      : 'text-navy-700 dark:text-navy-200 hover:text-navy-950 dark:hover:text-white'
                  }`}
                >
                  {active === link.id && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-navy-800 to-forest-600 shadow-soft"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-navy-200/70 dark:border-navy-700 text-navy-700 dark:text-navy-200 transition hover:border-forest-400 hover:text-forest-600 dark:hover:text-forest-300"
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={theme}
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="text-lg"
                >
                  {theme === 'dark' ? <FiSun /> : <FiMoon />}
                </motion.span>
              </AnimatePresence>
            </button>

            <a
              href="#contact"
              className="hidden md:inline-flex items-center rounded-full bg-gradient-to-r from-navy-800 to-forest-600 px-5 py-2.5 text-sm font-semibold text-white shadow-soft transition hover:shadow-glow hover:-translate-y-0.5"
            >
              Let&apos;s Talk
            </a>

            <button
              onClick={() => setOpen(!open)}
              className="xl:hidden flex h-10 w-10 items-center justify-center rounded-full border border-navy-200/70 dark:border-navy-700 text-navy-800 dark:text-white"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
            >
              {open ? <FiX className="text-xl" /> : <FiMenu className="text-xl" />}
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-40 xl:hidden bg-white/92 dark:bg-navy-950/95 backdrop-blur-2xl"
          >
            <div className="absolute top-0 left-0 right-0 bottom-0 overflow-hidden pointer-events-none">
              <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-forest-500/15 blur-3xl" />
              <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-navy-500/15 blur-3xl" />
            </div>
            <nav className="relative flex h-full flex-col items-center justify-center gap-1 px-8" aria-label="Mobile">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 12 }}
                  transition={{ delay: 0.06 * i + 0.1, duration: 0.4 }}
                  className={`py-2.5 font-display text-3xl font-semibold tracking-tight transition-colors ${
                    active === link.id
                      ? 'text-gradient'
                      : 'text-navy-900 dark:text-white'
                  }`}
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.a
                href="#contact"
                onClick={() => setOpen(false)}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ delay: 0.06 * navLinks.length + 0.15, duration: 0.4 }}
                className="mt-6 rounded-full bg-gradient-to-r from-navy-800 to-forest-600 px-8 py-3.5 font-semibold text-white shadow-lift"
              >
                Let&apos;s Talk
              </motion.a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
