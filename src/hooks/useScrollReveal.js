// hooks/useScrollReveal.js
// Triggers Framer Motion animations on scroll into view
import { useInView } from 'framer-motion'
import { useRef } from 'react'

export function useScrollReveal(threshold = 0.15) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: `-${threshold * 100}px 0px` })
  return [ref, isInView]
}
