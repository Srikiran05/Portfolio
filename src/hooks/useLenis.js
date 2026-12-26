import { useEffect, useRef } from 'react'
import Lenis from 'lenis'

export function useLenis(paused = false) {
  const lenisRef = useRef(null)
  const scrollStateRef = useRef({
    scroll: 0,
    limit: 1,
    progress: 0,
    velocity: 0,
    direction: 1,
  })

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const lenis = new Lenis({
      duration: prefersReduced ? 0.01 : 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: !prefersReduced,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.4,
      infinite: false,
    })

    lenisRef.current = lenis

    lenis.on('scroll', (e) => {
      scrollStateRef.current.scroll = e.scroll
      scrollStateRef.current.limit = e.limit || 1
      scrollStateRef.current.progress = e.progress || 0
      scrollStateRef.current.velocity = e.velocity || 0
      scrollStateRef.current.direction = e.direction || 1
    })

    let rafId = 0
    const raf = (time) => {
      lenis.raf(time)
      // Gently decay velocity when idle
      scrollStateRef.current.velocity *= 0.92
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  useEffect(() => {
    if (!lenisRef.current) return
    if (paused) {
      lenisRef.current.stop()
    } else {
      lenisRef.current.start()
    }
  }, [paused])

  const scrollTo = (target, options = {}) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, {
        offset: -72,
        duration: 1.25,
        ...options,
      })
    } else if (typeof target === 'string') {
      document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' })
    } else if (typeof target === 'number') {
      window.scrollTo({ top: target, behavior: 'smooth' })
    }
  }

  return { lenisRef, scrollStateRef, scrollTo }
}
