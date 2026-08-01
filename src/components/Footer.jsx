import { FiMail, FiLinkedin, FiMapPin } from 'react-icons/fi'
import { profile, navLinks } from '../data/profile'
import Logo from './Logo'

const socials = [
  { icon: FiLinkedin, href: profile.linkedin, label: 'LinkedIn' },
  { icon: FiMail, href: `mailto:${profile.email}`, label: 'Email' },
]

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="relative overflow-hidden bg-navy-950 text-navy-200">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-40 right-0 h-[420px] w-[420px] rounded-full bg-forest-500/10 blur-[120px]" />
        <div className="absolute -bottom-40 left-0 h-[420px] w-[420px] rounded-full bg-navy-500/15 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8 py-16 md:py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 border-b border-white/10 pb-12">
          <div className="max-w-xl">
            <Logo showText={false} />
            <blockquote className="mt-8 font-display text-2xl md:text-4xl font-semibold leading-snug text-white">
              “Success is not measured by profit, but by the lives we lift.”
            </blockquote>
            <p className="mt-4 text-sm text-navy-300">
              — {profile.name}, on purpose-driven leadership
            </p>
          </div>

          <div className="flex flex-col gap-6">
            <div className="grid grid-cols-2 gap-x-12 gap-y-2.5 sm:grid-cols-3">
              {navLinks.map((l) => (
                <a
                  key={l.id}
                  href={`#${l.id}`}
                  className="text-sm text-navy-300 transition-colors hover:text-emerald-300"
                >
                  {l.label}
                </a>
              ))}
            </div>
            <div className="flex items-center gap-3">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                  aria-label={label}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-navy-100 transition hover:border-emerald-400 hover:text-emerald-300 hover:-translate-y-0.5"
                >
                  <Icon />
                </a>
              ))}
              <div className="flex items-center gap-2 text-sm text-navy-300">
                <FiMapPin className="text-emerald-300" /> {profile.location}
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8">
          <p className="text-xs text-navy-400">
            © {year} {profile.name}. Crafted with purpose. All rights reserved.
          </p>
          <div className="flex items-center gap-5 text-xs text-navy-400">
            <a href={profile.cvPath} download className="hover:text-emerald-300 transition-colors">
              Download Resume
            </a>
            <a href={`mailto:${profile.email}`} className="hover:text-emerald-300 transition-colors">
              {profile.email}
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
