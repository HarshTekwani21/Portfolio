import { motion } from 'framer-motion'
import { HiArrowUpRight } from 'react-icons/hi2'

const experiences = [
  {
    role: 'AI/ML Engineer',
    company: 'Tagbin Pvt Ltd',
    location: 'Gurugram',
    period: 'Nov 2025 — Present',
    desc: 'Delivering AI business solutions for public and private sector clients. Building agentic and Text-to-SQL systems and improving the efficiency of OCR engines.',
    current: true,
  },
  {
    role: 'Software Engineer',
    company: 'Augmented Transformation Pvt Ltd',
    location: 'Remote',
    period: 'Jun 2025 — Oct 2025',
    desc: 'Built RPA business solutions using Blue Prism across multiple projects and integrated Python with Blue Prism to extend automation capabilities.',
  },
  {
    role: 'Network Engineer Trainee',
    company: 'Orbit Techsol India Pvt Ltd',
    location: 'Delhi',
    period: 'Jan 2025 — May 2025',
    desc: 'Gained hands-on experience with routing and switching across enterprise networking setups.',
  },
  {
    role: 'AI/ML Apprentice',
    company: 'Sequantix Pvt Ltd',
    location: 'Remote',
    period: 'Jun 2024 — Sep 2024',
    desc: 'Worked on AI solutions across multiple projects — built an OCR engine and an agentic pipeline.',
  },
]

const ease = [0.22, 1, 0.36, 1]

export default function Experience() {
  return (
    <section id="experience" className="py-20 sm:py-28 scroll-mt-20 border-t border-[var(--line)] bg-[var(--surface)]/40">
      <div className="container-x">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease }}
          className="flex flex-wrap items-end justify-between gap-6 mb-12"
        >
          <div className="max-w-2xl">
            <p className="eyebrow mb-4">Experience</p>
            <h2 className="section-title mb-4">Where I've worked</h2>
            <p className="section-lead">
              Four years spanning AI/ML engineering, RPA automation, and enterprise
              networking — each role compounding into shipped production software.
            </p>
          </div>
          <a
            href="/cv.pdf"
            target="_blank"
            className="inline-flex items-center gap-2 text-sm text-[var(--muted)] hover:text-[var(--text)] transition-colors link-underline"
          >
            Download CV
            <HiArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </motion.div>

        <div className="relative pl-6 sm:pl-8">
          <div className="absolute left-[5px] sm:left-[7px] top-2 bottom-2 w-px bg-[var(--line)]" />

          {experiences.map((exp, i) => (
            <motion.div
              key={exp.company + exp.period}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.08, ease }}
              className="relative pb-12 last:pb-0"
            >
              <span
                className={`absolute -left-6 sm:-left-8 top-2 w-2.5 h-2.5 rounded-full z-10 ${
                  exp.current
                    ? 'bg-[var(--accent)] ring-4 ring-[var(--accent-soft)]'
                    : 'bg-[var(--surface-2)] border border-[var(--line-strong)]'
                }`}
                style={{ transform: 'translateX(1px)' }}
              />

              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-2 text-xs text-[var(--muted)]">
                <span>{exp.period}</span>
                <span className="divider-dot" />
                <span>{exp.location}</span>
                {exp.current && (
                  <>
                    <span className="divider-dot" />
                    <span className="chip-accent !py-0 !text-[11px]">Current</span>
                  </>
                )}
              </div>
              <h3 className="font-display text-xl font-semibold tracking-tight mb-1 text-[var(--text)]">
                {exp.role}
              </h3>
              <p className="text-sm text-[var(--muted-2)] mb-2.5">{exp.company}</p>
              <p className="text-[14px] text-[var(--muted)] leading-relaxed max-w-2xl">{exp.desc}</p>
            </motion.div>
          ))}
        </div>

        <a href="/cv.pdf" target="_blank" className="btn-ghost mt-10">
          Download full CV
          <HiArrowUpRight className="w-4 h-4" />
        </a>
      </div>
    </section>
  )
}
