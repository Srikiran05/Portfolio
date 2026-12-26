import { ArrowUp } from 'lucide-react'
import { PROFILE } from '../data/portfolio'
import Magnetic from './Magnetic'

export default function Footer({ scrollTo }) {
  return (
    <footer className="relative z-10 border-t border-[var(--border)] py-10 px-5 sm:px-8">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[var(--ink-muted)] text-center sm:text-left">
          © {new Date().getFullYear()} {PROFILE.fullName} — Built with Lenis, Framer Motion, Anime.js &amp; WebGL
        </div>

        <Magnetic strength={0.28}>
          <button
            type="button"
            onClick={() => scrollTo('#home', { offset: 0 })}
            data-cursor="TOP"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)] font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--ink)] transition-colors"
          >
            Back to Top
            <ArrowUp size={13} className="text-[var(--accent)]" />
          </button>
        </Magnetic>
      </div>
    </footer>
  )
}
