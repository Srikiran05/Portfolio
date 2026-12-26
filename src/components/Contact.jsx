import { useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import emailjs from '@emailjs/browser'
import { Mail, Phone, MapPin, Github, Linkedin, Send, Check, Copy, AlertCircle } from 'lucide-react'
import { PROFILE } from '../data/portfolio'
import Magnetic from './Magnetic'

export default function Contact() {
  const formRef = useRef(null)
  const [sending, setSending] = useState(false)
  const [copied, setCopied] = useState(false)
  const [toast, setToast] = useState(null)

  const showToast = (type, message) => {
    setToast({ type, message })
    setTimeout(() => setToast(null), 4500)
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      showToast('success', 'Email copied to clipboard.')
      setTimeout(() => setCopied(false), 2500)
    } catch {
      showToast('error', 'Could not copy email automatically.')
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!formRef.current || sending) return
    setSending(true)
    try {
      await emailjs.sendForm(
        PROFILE.emailjs.serviceId,
        PROFILE.emailjs.templateId,
        formRef.current,
        { publicKey: PROFILE.emailjs.publicKey },
      )
      formRef.current.reset()
      showToast('success', 'Message sent successfully — I will reply shortly.')
    } catch {
      showToast('error', 'Failed to send message. Please email me directly.')
    } finally {
      setSending(false)
    }
  }

  return (
    <section
      id="contact"
      className="relative z-10 py-24 sm:py-36 px-5 sm:px-8 max-w-7xl mx-auto"
    >
      <div className="flex items-center justify-between border-t border-[var(--border)] pt-6 mb-14 font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--ink-muted)]">
        <span>(05) Contact</span>
        <span className="text-[var(--accent)]">Start a Conversation</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        <div className="lg:col-span-5 space-y-8">
          <h2 className="font-display text-4xl sm:text-6xl font-extrabold uppercase tracking-[-0.03em] leading-[0.94] text-[var(--ink)]">
            Let&apos;s Build <span className="text-[var(--accent)]">Together</span>
          </h2>

          <p className="text-base text-[var(--ink-muted)] leading-relaxed max-w-md">
            Have a freelance AI pipeline, full-stack product, or full-time engineering role in mind? Drop a message and let&apos;s talk.
          </p>

          <div className="space-y-4">
            <button
              type="button"
              onClick={copyEmail}
              data-cursor="COPY"
              className="w-full p-4 rounded-xl border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)] transition-colors flex items-center justify-between gap-3 text-left"
            >
              <div className="flex items-center gap-3 min-w-0">
                <Mail size={16} className="text-[var(--accent)] shrink-0" />
                <span className="font-mono-tech text-xs sm:text-sm text-[var(--ink)] truncate">
                  {PROFILE.email}
                </span>
              </div>
              {copied ? (
                <Check size={15} className="text-[var(--accent)] shrink-0" />
              ) : (
                <Copy size={15} className="text-[var(--ink-muted)] shrink-0" />
              )}
            </button>

            <a
              href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
              className="w-full p-4 rounded-xl border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--border-strong)] transition-colors flex items-center gap-3"
            >
              <Phone size={16} className="text-[var(--accent)] shrink-0" />
              <span className="font-mono-tech text-xs sm:text-sm text-[var(--ink)]">
                {PROFILE.phone}
              </span>
            </a>

            <div className="w-full p-4 rounded-xl border border-[var(--border)] bg-[var(--surface)] flex items-center gap-3">
              <MapPin size={16} className="text-[var(--accent)] shrink-0" />
              <span className="font-mono-tech text-xs sm:text-sm text-[var(--ink-muted)]">
                {PROFILE.location}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3 pt-2">
            <Magnetic strength={0.28}>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                data-cursor="LINKEDIN"
                className="w-11 h-11 rounded-full border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)] hover:text-[var(--accent)] flex items-center justify-center text-[var(--ink)] transition-colors"
              >
                <Linkedin size={17} />
              </a>
            </Magnetic>
            <Magnetic strength={0.28}>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                data-cursor="GITHUB"
                className="w-11 h-11 rounded-full border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)] hover:text-[var(--accent)] flex items-center justify-center text-[var(--ink)] transition-colors"
              >
                <Github size={17} />
              </a>
            </Magnetic>
          </div>
        </div>

        {/* EmailJS Form */}
        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className="lg:col-span-7 p-6 sm:p-10 rounded-2xl border border-[var(--border)] bg-[var(--surface)] backdrop-blur-md space-y-5"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="space-y-2">
              <label className="block font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                Your Name
              </label>
              <input
                type="text"
                name="from_name"
                required
                placeholder="Your Name"
                className="w-full px-4 py-3.5 rounded-xl bg-[var(--bg)]/70 border border-[var(--border)] focus:border-[var(--accent)] focus:outline-none text-base sm:text-sm text-[var(--ink)] placeholder:text-[var(--ink-subtle)] transition-colors"
              />
            </div>

            <div className="space-y-2">
              <label className="block font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                Your Email
              </label>
              <input
                type="email"
                name="from_email"
                required
                placeholder="Your Email"
                className="w-full px-4 py-3.5 rounded-xl bg-[var(--bg)]/70 border border-[var(--border)] focus:border-[var(--accent)] focus:outline-none text-base sm:text-sm text-[var(--ink)] placeholder:text-[var(--ink-subtle)] transition-colors"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="block font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
              Subject
            </label>
            <input
              type="text"
              name="subject"
              required
              placeholder="Project inquiry / Collaboration"
              className="w-full px-4 py-3.5 rounded-xl bg-[var(--bg)]/70 border border-[var(--border)] focus:border-[var(--accent)] focus:outline-none text-base sm:text-sm text-[var(--ink)] placeholder:text-[var(--ink-subtle)] transition-colors"
            />
          </div>

          <div className="space-y-2">
            <label className="block font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
              Message
            </label>
            <textarea
              name="message"
              required
              rows={5}
              placeholder="Tell me about what you are building..."
              className="w-full px-4 py-3.5 rounded-xl bg-[var(--bg)]/70 border border-[var(--border)] focus:border-[var(--accent)] focus:outline-none text-base sm:text-sm text-[var(--ink)] placeholder:text-[var(--ink-subtle)] resize-y transition-colors"
            />
          </div>

          <Magnetic strength={0.18}>
            <button
              type="submit"
              disabled={sending}
              data-cursor="SEND"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[var(--ink)] text-[var(--bg)] font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] hover:opacity-85 disabled:opacity-60 transition-opacity"
            >
              <span>{sending ? 'Sending...' : 'Send Message'}</span>
              <Send size={14} />
            </button>
          </Magnetic>
        </form>
      </div>

      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.28 }}
            role="status"
            className={`fixed bottom-4 left-4 right-4 sm:bottom-6 sm:left-auto sm:right-6 sm:max-w-sm z-[95] flex items-center gap-2.5 px-5 py-3.5 rounded-2xl sm:rounded-full border font-mono-tech text-xs backdrop-blur-xl shadow-2xl ${toast.type === 'success'
                ? 'bg-[#0c0c10]/95 border-[#CCFF00]/60 text-[#CCFF00]'
                : 'bg-[#0c0c10]/95 border-red-500/60 text-red-400'
              }`}
          >
            {toast.type === 'success' ? <Check size={14} /> : <AlertCircle size={14} />}
            <span>{toast.message}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
