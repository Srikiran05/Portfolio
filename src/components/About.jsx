import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import anime from 'animejs'
import { Camera, MapPin, Terminal } from 'lucide-react'
import { PROFILE, STATS } from '../data/portfolio'

function AnimatedStat({ value, decimals = 0, prefix = '', suffix = '', label, inView }) {
  const numRef = useRef(null)
  const doneRef = useRef(false)

  useEffect(() => {
    if (!inView || doneRef.current || !numRef.current) return
    doneRef.current = true

    const format = (n) => (decimals > 0 ? n.toFixed(decimals) : String(Math.round(n)))
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) {
      numRef.current.textContent = format(value)
      return
    }

    const obj = { n: 0 }
    anime({
      targets: obj,
      n: value,
      duration: 1300,
      easing: 'easeOutExpo',
      update: () => {
        if (numRef.current) {
          numRef.current.textContent = format(obj.n)
        }
      },
    })
  }, [inView, value, decimals])

  return (
    <div className="p-5 sm:p-6 border border-[var(--border)] bg-[var(--surface)] backdrop-blur-sm rounded-2xl">
      <div className="flex items-baseline gap-0.5">
        {prefix && (
          <span className="font-mono-tech text-xs sm:text-sm font-semibold text-[var(--accent)] mr-1">
            {prefix}
          </span>
        )}
        <span
          ref={numRef}
          className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--ink)] tabular-nums"
        >
          0
        </span>
        {suffix && (
          <span className="font-mono-tech text-sm font-semibold text-[var(--accent)]">
            {suffix}
          </span>
        )}
      </div>
      <p className="mt-2 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
        {label}
      </p>
    </div>
  )
}

export default function About() {
  const sectionRef = useRef(null)
  const statsRef = useRef(null)
  const statsInView = useInView(statsRef, { once: true, margin: '-80px' })
  const [photoError, setPhotoError] = useState(false)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })
  const photoY = useTransform(scrollYProgress, [0, 1], [32, -32])

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative z-10 py-24 sm:py-36 px-5 sm:px-8 max-w-7xl mx-auto"
    >
      <div className="flex items-center justify-between border-t border-[var(--border)] pt-6 mb-14 font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--ink-muted)]">
        <span>(02) About &amp; Portrait</span>
        <span className="text-[var(--accent)]">The Developer</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Dedicated Medium Circular Logo-Style Portrait */}
        <motion.div
          style={{ y: photoY }}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 flex flex-col items-center justify-center gap-6"
        >
          <div className="relative flex items-center justify-center p-4">
            {/* Outer logo-style ring */}
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-full border border-[var(--border)]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-1.5 rounded-full border border-dashed border-[var(--accent)]/35"
            />

            <div
              data-cursor="PHOTO"
              className="group relative w-56 h-56 sm:w-64 sm:h-64 md:w-72 md:h-72 rounded-full overflow-hidden border-2 border-[var(--border-strong)] group-hover:border-[var(--accent)] bg-[var(--bg-elevated)] shadow-2xl transition-colors duration-500"
            >
              {!photoError ? (
                <img
                  src={PROFILE.photoPath}
                  alt={`${PROFILE.fullName} portrait`}
                  onError={() => setPhotoError(true)}
                  className="w-full h-full object-cover object-top grayscale contrast-110 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
                />
              ) : (
                <div className="relative w-full h-full flex flex-col items-center justify-center p-6 text-center">
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 opacity-35"
                    style={{
                      background:
                        'radial-gradient(circle at 50% 40%, rgba(204,255,0,0.22), transparent 68%)',
                    }}
                  />
                  <span className="relative z-10 font-display text-5xl sm:text-6xl font-extrabold tracking-tight text-[var(--accent)]">
                    SM
                  </span>
                  <span className="relative z-10 mt-2 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[var(--ink-muted)] inline-flex items-center gap-1.5">
                    <Camera size={11} className="text-[var(--accent)]" />
                    public/profile.jpg
                  </span>
                </div>
              )}
            </div>
          </div>

          <div className="inline-flex items-center gap-4 px-4 py-2 rounded-full border border-[var(--border)] bg-[var(--surface)] font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
            <span className="inline-flex items-center gap-1.5">
              <MapPin size={12} className="text-[var(--accent)]" />
              {PROFILE.location}
            </span>
            <span className="opacity-30">|</span>
            <span className="inline-flex items-center gap-1.5">
              <Terminal size={12} className="text-[var(--accent)]" />
              Dev / AI
            </span>
          </div>
        </motion.div>

        {/* Bio & Anime.js Counters */}
        <div className="lg:col-span-7 flex flex-col justify-between gap-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-6"
          >
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.08] text-[var(--ink)]">
              {PROFILE.bioLead}
            </h2>

            <div className="space-y-4 max-w-2xl">
              {PROFILE.bioBody.map((para, i) => (
                <p
                  key={i}
                  className="text-base sm:text-lg text-[var(--ink-muted)] leading-relaxed"
                >
                  {para}
                </p>
              ))}
            </div>
          </motion.div>

          <div ref={statsRef} className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
            {STATS.map((stat) => (
              <AnimatedStat key={stat.label} {...stat} inView={statsInView} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
