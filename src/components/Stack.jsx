import { motion } from 'framer-motion'
import { CAPABILITIES, MARQUEE_ITEMS } from '../data/portfolio'

export default function Stack() {
  return (
    <section id="stack" className="relative z-10 py-20 sm:py-32">
      {/* Kinetic marquee band */}
      <div className="w-full overflow-hidden border-y border-[var(--border)] bg-[var(--surface)] backdrop-blur-sm py-5 mb-20">
        <div className="marquee-track">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="mx-6 sm:mx-10 font-display text-2xl sm:text-4xl font-bold uppercase tracking-tight text-[var(--ink)] flex items-center gap-6 sm:gap-10 whitespace-nowrap"
            >
              <span>{item}</span>
              <span className="text-[var(--accent)] text-xl">✦</span>
            </span>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex items-center justify-between border-t border-[var(--border)] pt-6 mb-12 font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--ink-muted)]">
          <span>(04) Capabilities &amp; Stack</span>
          <span className="text-[var(--accent)]">Production Tooling</span>
        </div>

        <h2 className="font-display text-4xl sm:text-6xl font-extrabold uppercase tracking-[-0.03em] leading-[0.95] text-[var(--ink)] mb-14">
          Engineered <span className="text-[var(--accent)]">End-to-End</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CAPABILITIES.map((cap, idx) => (
            <motion.div
              key={cap.index}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.55, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="group p-7 sm:p-8 rounded-2xl border border-[var(--border)] bg-[var(--surface)] backdrop-blur-md hover:border-[var(--accent)] transition-colors duration-400 flex flex-col justify-between gap-6"
            >
              <div className="space-y-3">
                <span className="font-mono-tech text-xs tracking-[0.2em] text-[var(--accent)]">
                  {cap.index}
                </span>
                <h3 className="font-heading text-2xl font-bold text-[var(--ink)]">
                  {cap.title}
                </h3>
                <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
                  {cap.summary}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 pt-4 border-t border-[var(--border)]">
                {cap.items.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-full border border-[var(--border)] bg-[var(--bg)]/50 font-mono-tech text-[11px] text-[var(--ink-muted)] group-hover:text-[var(--ink)] transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
