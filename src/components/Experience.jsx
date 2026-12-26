import { motion } from 'framer-motion'
import { Briefcase, GraduationCap, Award, Trophy } from 'lucide-react'
import { EXPERIENCE, EDUCATION, CERTIFICATIONS, ACHIEVEMENTS } from '../data/portfolio'

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative z-10 py-24 sm:py-32 px-5 sm:px-8 max-w-7xl mx-auto"
    >
      <div className="flex items-center justify-between border-t border-[var(--border)] pt-6 mb-14 font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--ink-muted)]">
        <span className="inline-flex items-center gap-3">
          <span className="text-[var(--accent)]">+</span>
          (03) Experience &amp; Credentials
        </span>
        <span className="text-[var(--accent)]">Resume Snapshot</span>
      </div>

      {/* Work Experience */}
      <div className="mb-20">
        <div className="flex items-center gap-3 mb-8">
          <Briefcase size={18} className="text-[var(--accent)]" />
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold uppercase tracking-[-0.03em] text-[var(--ink)]">
            Experience
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {EXPERIENCE.map((exp, idx) => (
            <motion.article
              key={`${exp.role}-${exp.org}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="p-6 sm:p-7 rounded-2xl border border-[var(--border)] bg-[var(--surface)] backdrop-blur-md hover:border-[var(--accent)] transition-colors duration-400 flex flex-col gap-5"
            >
              <div className="flex flex-col gap-3">
                <div>
                  <h3 className="font-heading text-lg sm:text-xl font-bold text-[var(--ink)]">
                    {exp.role}
                  </h3>
                  <p className="mt-1 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--accent)]">
                    {exp.org}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {exp.type === 'Current' && (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[var(--ink)] text-[var(--bg)] font-mono-tech text-[10px] font-semibold uppercase tracking-[0.14em] leading-none">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                      Current
                    </span>
                  )}
                  <span className="px-2.5 py-1 rounded-full border border-[var(--border)] font-mono-tech text-[10px] text-[var(--ink-muted)] whitespace-nowrap leading-none">
                    {exp.period}
                  </span>
                </div>
              </div>

              <ul className="space-y-3 text-sm text-[var(--ink-muted)] leading-relaxed">
                {exp.points.map((pt, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] shrink-0 mt-2" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Education, Certifications & Achievements */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Education */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5 }}
          className="p-6 sm:p-7 rounded-2xl border border-[var(--border)] bg-[var(--surface)] backdrop-blur-md space-y-5"
        >
          <div className="flex items-center gap-2.5 font-mono-tech text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
            <GraduationCap size={16} />
            <span>Education</span>
          </div>
          <div className="space-y-5">
            {EDUCATION.map((ed) => (
              <div key={ed.degree} className="pb-4 last:pb-0 border-b last:border-b-0 border-[var(--border)]">
                <h4 className="font-heading font-semibold text-sm sm:text-base text-[var(--ink)]">
                  {ed.degree}
                </h4>
                <p className="text-xs text-[var(--ink-muted)] mt-1">{ed.school}</p>
                <div className="mt-2 flex items-center justify-between font-mono-tech text-[11px]">
                  <span className="text-[var(--ink-subtle)]">{ed.period}</span>
                  <span className="text-[var(--accent)] font-semibold">{ed.score}</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5, delay: 0.06 }}
          className="p-6 sm:p-7 rounded-2xl border border-[var(--border)] bg-[var(--surface)] backdrop-blur-md space-y-5"
        >
          <div className="flex items-center gap-2.5 font-mono-tech text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
            <Award size={16} />
            <span>Certifications</span>
          </div>
          <div className="space-y-5">
            {CERTIFICATIONS.map((cert) => (
              <div key={cert.title} className="pb-4 last:pb-0 border-b last:border-b-0 border-[var(--border)]">
                <h4 className="font-heading font-semibold text-sm sm:text-base text-[var(--ink)] leading-snug">
                  {cert.title}
                </h4>
                <div className="mt-2 flex items-center justify-between font-mono-tech text-[11px]">
                  <span className="text-[var(--ink-muted)]">{cert.issuer}</span>
                  <span className="text-[var(--accent)]">{cert.date}</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Achievements */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5, delay: 0.12 }}
          className="p-6 sm:p-7 rounded-2xl border border-[var(--border)] bg-[var(--surface)] backdrop-blur-md space-y-5"
        >
          <div className="flex items-center gap-2.5 font-mono-tech text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
            <Trophy size={16} />
            <span>Achievements</span>
          </div>
          <div className="space-y-5">
            {ACHIEVEMENTS.map((ach) => (
              <div key={ach.label} className="pb-4 last:pb-0 border-b last:border-b-0 border-[var(--border)] space-y-1.5">
                <span className="inline-block font-mono-tech text-[10px] uppercase tracking-[0.16em] px-2 py-0.5 rounded-full bg-[var(--accent-soft)] text-[var(--accent)]">
                  {ach.label}
                </span>
                <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
                  {ach.text}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
