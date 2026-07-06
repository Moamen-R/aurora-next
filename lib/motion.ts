'use client'
import { Variants } from 'framer-motion'

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1, y: 0,
    transition: { duration: 0.72, ease: [0.22, 1, 0.36, 1] }
  }
}

export const staggerContainer: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.09, delayChildren: 0.06 }
  }
}

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: .965, y: 18 },
  show: { opacity: 1, scale: 1, y: 0, transition: { duration: .62, ease: [0.22,1,0.36,1]} }
}
