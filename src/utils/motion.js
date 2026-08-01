const ease = [0.22, 1, 0.36, 1]

export const fadeUp = {
  hidden: { opacity: 0, y: 36 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease, delay: i * 0.08 },
  }),
}

export const fadeDown = {
  hidden: { opacity: 0, y: -24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease, delay: i * 0.08 },
  }),
}

export const fadeLeft = {
  hidden: { opacity: 0, x: 48 },
  visible: (i = 0) => ({
    opacity: 1,
    x: 0,
    transition: { duration: 0.75, ease, delay: i * 0.08 },
  }),
}

export const fadeRight = {
  hidden: { opacity: 0, x: -48 },
  visible: (i = 0) => ({
    opacity: 1,
    x: 0,
    transition: { duration: 0.75, ease, delay: i * 0.08 },
  }),
}

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: (i = 0) => ({
    opacity: 1,
    scale: 1,
    transition: { duration: 0.7, ease, delay: i * 0.08 },
  }),
}

export const blurReveal = {
  hidden: { opacity: 0, filter: 'blur(12px)', y: 20 },
  visible: (i = 0) => ({
    opacity: 1,
    filter: 'blur(0px)',
    y: 0,
    transition: { duration: 0.8, ease, delay: i * 0.1 },
  }),
}

export const stagger = {
  hidden: {},
  visible: (i = 0) => ({
    transition: { staggerChildren: 0.09, delayChildren: i * 0.1 },
  }),
}

export const staggerItem = {
  hidden: { opacity: 0, y: 26 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease },
  },
}

export const viewportOnce = { once: true, margin: '-80px' }
