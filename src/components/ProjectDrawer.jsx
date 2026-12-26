import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Github, ExternalLink, CheckCircle2 } from 'lucide-react'

export default function ProjectDrawer({ project, onClose }) {
  useEffect(() => {
    if (!project) return
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project && (
        <div className="fixed inset-0 z-[80] flex justify-end" data-lenis-prevent>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
          />

          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label={project.title}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-2xl h-[100dvh] overflow-y-auto overscroll-contain bg-[var(--bg)] border-l border-[var(--border-strong)] flex flex-col"
          >
            {/* Header bar */}
            <div className="sticky top-0 z-20 flex items-center justify-between px-6 sm:px-8 py-5 bg-[var(--bg)]/90 backdrop-blur-xl border-b border-[var(--border)]">
              <span className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
                Case Study {project.index} · {project.year}
              </span>
              <button
                type="button"
                onClick={onClose}
                data-cursor="CLOSE"
                aria-label="Close case study"
                className="w-9 h-9 rounded-full border border-[var(--border)] hover:border-[var(--accent)] flex items-center justify-center text-[var(--ink)] transition-colors"
              >
                <X size={16} />
              </button>
            </div>

            {/* Cover */}
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-[var(--bg-elevated)] shrink-0">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Body */}
            <div className="p-6 sm:p-10 space-y-8 flex-1">
              <div className="space-y-2">
                <p className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                  {project.client} · {project.status}
                </p>
                <h3 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--ink)]">
                  {project.title}
                </h3>
                <p className="text-sm font-mono-tech text-[var(--accent)]">
                  {project.subtitle}
                </p>
              </div>

              <p className="text-base text-[var(--ink-muted)] leading-relaxed">
                {project.description}
              </p>

              <div className="space-y-3">
                <h4 className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[var(--ink)]">
                  Key Architecture &amp; Highlights
                </h4>
                <ul className="space-y-3">
                  {project.highlights.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-[var(--ink-muted)]">
                      <CheckCircle2 size={16} className="text-[var(--accent)] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-3">
                <h4 className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[var(--ink)]">
                  Tech Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] font-mono-tech text-xs text-[var(--ink)]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-4 border-t border-[var(--border)]">
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="LIVE"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] hover:opacity-90 transition-opacity"
                  >
                    <ExternalLink size={14} />
                    Live Preview
                  </a>
                )}
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="GITHUB"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--ink)] font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[var(--surface-hover)] transition-colors"
                  >
                    <Github size={14} />
                    View Source
                  </a>
                )}
                {!project.live && !project.github && (
                  <span className="font-mono-tech text-xs text-[var(--ink-muted)]">
                    Private client build — walkthrough available on request.
                  </span>
                )}
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  )
}
