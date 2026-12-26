import { useRef, useState } from 'react'
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { PROJECTS, PROJECT_CATEGORIES } from '../data/portfolio'

function TiltProjectCard({ project, idx, onSelect }) {
  const cardRef = useRef(null)
  const mx = useMotionValue(0.5)
  const my = useMotionValue(0.5)

  const sx = useSpring(mx, { stiffness: 260, damping: 26, mass: 0.4 })
  const sy = useSpring(my, { stiffness: 260, damping: 26, mass: 0.4 })

  const rotateX = useTransform(sy, [0, 1], [6, -6])
  const rotateY = useTransform(sx, [0, 1], [-7, 7])
  const imgX = useTransform(sx, [0, 1], [10, -10])
  const imgY = useTransform(sy, [0, 1], [8, -8])
  const glareX = useTransform(sx, [0, 1], ['0%', '100%'])
  const glareY = useTransform(sy, [0, 1], ['0%', '100%'])

  const [hovered, setHovered] = useState(false)

  const onMove = (e) => {
    const rect = cardRef.current?.getBoundingClientRect()
    if (!rect) return
    mx.set((e.clientX - rect.left) / rect.width)
    my.set((e.clientY - rect.top) / rect.height)
  }

  const onLeave = () => {
    setHovered(false)
    mx.set(0.5)
    my.set(0.5)
  }

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 36, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-50px' }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{ duration: 0.6, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: 1100 }}
    >
      <motion.article
        ref={cardRef}
        onPointerMove={onMove}
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={onLeave}
        onClick={() => onSelect(project)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            onSelect(project)
          }
        }}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        whileTap={{ scale: 0.985 }}
        role="button"
        tabIndex={0}
        data-cursor="VIEW"
        className="group relative rounded-2xl overflow-hidden border border-[var(--border)] bg-[var(--surface)] backdrop-blur-md hover:border-[var(--accent)] transition-colors duration-400 flex flex-col will-change-transform touch-pan-y"
      >
        {/* Cursor-tracking iridescent glass sheen */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
          style={{
            opacity: hovered ? 1 : 0,
            background: useTransform(
              [glareX, glareY],
              ([x, y]) =>
                `radial-gradient(360px circle at ${x} ${y}, rgba(204,255,0,0.16), rgba(168,195,255,0.08) 40%, transparent 70%)`,
            ),
          }}
        />

        {/* Image stage with subtle opposing parallax */}
        <div className="relative aspect-[16/10] overflow-hidden bg-[var(--bg-elevated)]">
          <motion.img
            src={project.image}
            alt={project.title}
            loading="lazy"
            style={{ x: imgX, y: imgY, scale: hovered ? 1.09 : 1.04 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="w-full h-full object-cover grayscale contrast-110 brightness-95 group-hover:grayscale-0 group-hover:brightness-100 transition-[filter] duration-500 will-change-transform"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-80 group-hover:opacity-45 transition-opacity duration-500" />

          <div className="absolute top-4 left-4 right-4 z-10 flex items-center justify-between font-mono-tech text-[11px] uppercase tracking-[0.16em]">
            <span className="px-2.5 py-1 rounded-full bg-black/70 text-white backdrop-blur-md border border-white/15">
              {project.index} / {project.year}
            </span>
            <span className="px-2.5 py-1 rounded-full bg-[#CCFF00] text-[#050507] font-semibold">
              {project.status}
            </span>
          </div>
        </div>

        {/* Meta & summary */}
        <div className="relative z-10 p-6 sm:p-7 flex flex-col flex-1 justify-between gap-5">
          <div className="space-y-2.5">
            <div className="flex items-start justify-between gap-4">
              <h3 className="font-heading text-xl sm:text-2xl font-bold tracking-tight text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
                {project.title}
              </h3>
              <span className="w-9 h-9 rounded-full border border-[var(--border)] group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)] group-hover:text-[var(--accent-ink)] group-hover:rotate-45 flex items-center justify-center shrink-0 transition-all duration-300">
                <ArrowUpRight size={16} />
              </span>
            </div>
            <p className="text-sm text-[var(--ink-muted)] leading-relaxed line-clamp-2">
              {project.description}
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5 pt-2 border-t border-[var(--border)]">
            {project.tech.slice(0, 5).map((t) => (
              <span
                key={t}
                className="px-2.5 py-1 rounded-full border border-[var(--border)] font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[var(--ink-muted)] group-hover:border-[var(--border-strong)] transition-colors"
              >
                {t}
              </span>
            ))}
            {project.tech.length > 5 && (
              <span className="px-2.5 py-1 rounded-full border border-[var(--border)] font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[var(--accent)]">
                +{project.tech.length - 5}
              </span>
            )}
          </div>
        </div>
      </motion.article>
    </motion.div>
  )
}

export default function Projects({ onSelectProject }) {
  const [activeCategory, setActiveCategory] = useState('All')

  const filtered =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory)

  return (
    <section
      id="work"
      className="relative z-10 py-24 sm:py-36 px-5 sm:px-8 max-w-7xl mx-auto"
    >
      {/* Editorial crosshair bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] pt-6 mb-12 font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--ink-muted)]">
        <span className="inline-flex items-center gap-3">
          <span className="text-[var(--accent)]">+</span>
          (01) Selected Work
        </span>
        <span className="inline-flex items-center gap-3 text-[var(--accent)]">
          {filtered.length} Featured
          <span>+</span>
        </span>
      </div>

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14">
        <h2 className="font-display text-4xl sm:text-6xl font-extrabold uppercase tracking-[-0.03em] leading-[0.95] text-[var(--ink)]">
          Featured <span className="text-[var(--accent)]">Builds</span>
        </h2>

        {/* Filter pills */}
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
          {PROJECT_CATEGORIES.map((cat) => {
            const active = activeCategory === cat
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                data-cursor="FILTER"
                className={`relative px-4 py-2 rounded-full font-mono-tech text-[11px] uppercase tracking-[0.14em] transition-colors border ${
                  active
                    ? 'text-[var(--accent-ink)] border-[var(--accent)]'
                    : 'text-[var(--ink-muted)] border-[var(--border)] hover:border-[var(--border-strong)] hover:text-[var(--ink)]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="projectFilterPill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[var(--accent)] -z-10"
                  />
                )}
                {cat}
              </button>
            )
          })}
        </div>
      </div>

      {/* 3D Tilt Showcase Grid */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        <AnimatePresence mode="popLayout">
          {filtered.map((project, idx) => (
            <TiltProjectCard
              key={project.id}
              project={project}
              idx={idx}
              onSelect={onSelectProject}
            />
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  )
}
