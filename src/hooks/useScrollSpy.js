import { useEffect, useState } from 'react'

export default function useScrollSpy(ids, offsetRatio = 0.35) {
  const [active, setActive] = useState(ids[0] || '')

  useEffect(() => {
    let ticking = false
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        const scrollPos = window.scrollY + window.innerHeight * offsetRatio
        let current = ids[0]
        for (const id of ids) {
          const el = document.getElementById(id)
          if (el && el.offsetTop <= scrollPos) current = id
        }
        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 60) {
          current = ids[ids.length - 1]
        }
        setActive(current)
        ticking = false
      })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [ids, offsetRatio])

  return active
}
