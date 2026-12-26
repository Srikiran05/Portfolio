import { useEffect, useRef } from 'react'
import anime from 'animejs'
import { motion } from 'framer-motion'
import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import { PROFILE } from '../data/portfolio'
import Magnetic from './Magnetic'

export default function Hero({ ready, scrollTo }) {
  const headingRef = useRef(null)
  const subRef = useRef(null)

  useEffect(() => {
    if (!ready || !headingRef.current) return
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const letters = headingRef.current.querySelectorAll('.hero-line-inner')
    const subItems = subRef.current?.querySelectorAll('.hero-fade') || []

    if (prefersReduced) {
      letters.forEach((el) => { el.style.opacity = '1'; el.style.transform = 'none' })
      subItems.forEach((el) => { el.style.opacity = '1'; el.style.transform = 'none' })
      return
    }

    const tl = anime.timeline({ easing: 'easeOutExpo' })
      .add({
        targets: letters,
        translateY: ['105%', '0%'],
        opacity: [0, 1],
        duration: 950,
        delay: anime.stagger(95),
      })
      .add(
        {
          targets: subItems,
          translateY: [18, 0],
          opacity: [0, 1],
          duration: 650,
          delay: anime.stagger(75),
        },
        '-=620',
      )

    return () => tl.pause()
  }, [ready])

  return (
    <section
      id="home"
      className="relative z-10 min-h-[100svh] flex flex-col justify-between pt-28 pb-10 px-5 sm:px-8 max-w-7xl mx-auto"
    >
      {/* Top eyebrow */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-4 sm:pt-12">
        <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] backdrop-blur-md font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-[0.14em] sm:tracking-[0.16em] text-[var(--ink-muted)] leading-snug">
          <span className="w-2 h-2 rounded-full bg-[var(--accent)] shrink-0" />
          <span>{PROFILE.availability}</span>
        </span>

        <span className="font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[var(--ink-subtle)]">
          Portfolio / 2026
        </span>
      </div>

      {/* Center kinetic display headline */}
      <div className="my-auto py-8 sm:py-12">
        <h1
          ref={headingRef}
          className="font-display font-extrabold uppercase tracking-[-0.04em] leading-[0.92] text-[clamp(2.2rem,10vw,9.2rem)] text-[var(--ink)] select-none"
        >
          <span className="block overflow-hidden">
            <span className="hero-line-inner inline-block opacity-0">
              {PROFILE.firstName}
            </span>
          </span>
          <span className="block overflow-hidden">
            <span className="hero-line-inner inline-block opacity-0 text-[var(--accent)]">
              {PROFILE.lastName}
            </span>
          </span>
        </h1>

        <div
          ref={subRef}
          className="mt-8 sm:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end"
        >
          <div className="lg:col-span-6 space-y-3">
            <p className="hero-fade opacity-0 font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
              {PROFILE.role}
            </p>
            <p className="hero-fade opacity-0 text-base sm:text-lg text-[var(--ink-muted)] max-w-xl leading-relaxed">
              {PROFILE.tagline}
            </p>
          </div>

          <div className="hero-fade opacity-0 lg:col-span-6 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center lg:justify-end gap-3 sm:gap-3.5">
            <Magnetic strength={0.25} className="w-full sm:w-auto">
              <a
                href="#work"
                onClick={(e) => {
                  e.preventDefault()
                  scrollTo('#work')
                }}
                data-cursor="WORK"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] hover:opacity-90 transition-opacity"
              >
                Explore Work
                <ArrowDownRight size={15} />
              </a>
            </Magnetic>

            <Magnetic strength={0.25} className="w-full sm:w-auto">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault()
                  scrollTo('#contact')
                }}
                data-cursor="HIRE"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] backdrop-blur-md text-[var(--ink)] font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[var(--surface-hover)] transition-colors"
              >
                Get In Touch
                <ArrowUpRight size={15} />
              </a>
            </Magnetic>
          </div>
        </div>
      </div>

      {/* Bottom meta bar */}
      <div className="flex items-center justify-between pt-6 border-t border-[var(--border)] font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[var(--ink-subtle)]">
        <span>Scroll to explore</span>
        <motion.button
          type="button"
          onClick={() => scrollTo('#work')}
          data-cursor="SCROLL"
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          className="text-[var(--ink)] flex items-center gap-2"
          aria-label="Scroll down to selected work"
        >
          <span>Selected Work</span>
          <ArrowDownRight size={14} className="text-[var(--accent)]" />
        </motion.button>
      </div>
    </section>
  )
}
