import { profile } from '../data/profile'

export default function Logo({ className = '', showText = true, size = 'md' }) {
  const box = size === 'lg' ? 'w-12 h-12 text-xl' : 'w-10 h-10 text-base'
  return (
    <a href="#home" className={`flex items-center gap-3 group ${className}`} aria-label={`${profile.name} — home`}>
      <span
        className={`${box} rounded-xl bg-gradient-to-br from-navy-800 via-navy-600 to-forest-500 flex items-center justify-center font-display font-bold text-white shadow-lift ring-1 ring-white/20 transition-transform duration-300 group-hover:scale-105`}
      >
        {profile.initials}
      </span>
      {showText && (
        <span className="leading-tight">
          <span className="block font-display font-bold text-navy-950 dark:text-white">{profile.name}</span>
          <span className="block text-[11px] tracking-wide text-navy-500 dark:text-navy-300">
            CSR &amp; Sustainability
          </span>
        </span>
      )}
    </a>
  )
}
