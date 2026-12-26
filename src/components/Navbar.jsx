import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sun, Moon, Menu, X, ArrowUpRight } from 'lucide-react'
import { PROFILE } from '../data/portfolio'
import Magnetic from './Magnetic'

const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Stack', href: '#stack' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar({ scrollTo, isLight, onToggleTheme }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [timeStr, setTimeStr] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const updateClock = () => {
      try {
        const fmt = new Intl.DateTimeFormat('en-IN', {
          timeZone: PROFILE.timezone,
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        })
        setTimeStr(fmt.format(new Date()).toUpperCase())
      } catch {
        setTimeStr('IST')
      }
    }
    updateClock()
    const id = setInterval(updateClock, 30000)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prevOverflow
    }
  }, [menuOpen])

  const handleNav = (href) => {
    setMenuOpen(false)
    scrollTo(href)
  }

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'py-3 bg-[var(--bg)]/85 backdrop-blur-md border-b border-[var(--border)]'
            : 'py-5 bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault()
                handleNav('#home')
              }}
              data-cursor="TOP"
              className="font-heading font-bold text-base sm:text-lg tracking-[0.12em] text-[var(--ink)] flex items-center gap-0.5 leading-none"
            >
              {PROFILE.brand}
              <span className="text-[var(--ink-muted)] text-sm">®</span>
            </a>

            <span className="hidden lg:inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] animate-pulse" />
              Guntur, IN · {timeStr}
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-8" aria-label="Primary navigation">
            {NAV_LINKS.map((link) => (
              <Magnetic key={link.href} strength={0.22}>
                <a
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault()
                    handleNav(link.href)
                  }}
                  data-cursor="GO"
                  className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors"
                >
                  {link.label}
                </a>
              </Magnetic>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <Magnetic strength={0.25}>
              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
                data-cursor={isLight ? 'DARK' : 'LIGHT'}
                className="w-9 h-9 rounded-full border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--border-strong)] flex items-center justify-center text-[var(--ink)] transition-colors"
              >
                {isLight ? <Moon size={15} /> : <Sun size={15} />}
              </button>
            </Magnetic>

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault()
                handleNav('#contact')
              }}
              data-cursor="TALK"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[var(--ink)] text-[var(--bg)] font-mono-tech text-[11px] font-semibold uppercase tracking-[0.14em] hover:opacity-85 transition-opacity"
            >
              Let&apos;s Talk
              <ArrowUpRight size={13} />
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              className="md:hidden w-9 h-9 rounded-full border border-[var(--border)] bg-[var(--surface)] flex items-center justify-center text-[var(--ink)]"
            >
              {menuOpen ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            data-lenis-prevent
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 md:hidden bg-[var(--bg)]/95 backdrop-blur-md flex flex-col justify-between px-6 pt-24 pb-8 overflow-y-auto h-[100dvh]"
          >
            <nav className="flex flex-col gap-3 sm:gap-5" aria-label="Mobile navigation">
              {NAV_LINKS.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * idx, duration: 0.35 }}
                  onClick={(e) => {
                    e.preventDefault()
                    handleNav(link.href)
                  }}
                  className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--ink)] border-b border-[var(--border)] pb-3.5 flex items-center justify-between"
                >
                  <span>{link.label}</span>
                  <span className="font-mono-tech text-xs text-[var(--accent)]">0{idx + 1}</span>
                </motion.a>
              ))}
            </nav>

            <div className="flex flex-col gap-2 font-mono-tech text-xs text-[var(--ink-muted)]">
              <a href={`mailto:${PROFILE.email}`} className="text-[var(--ink)]">
                {PROFILE.email}
              </a>
              <span>{PROFILE.location} · {timeStr}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
