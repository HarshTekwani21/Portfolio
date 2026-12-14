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
    desc: 'Built RPA business solutions with Blue Prism across multiple projects and integrated Python with Blue Prism to extend automation capabilities.',
  },
  {
    role: 'Network Engineer Trainee',
    company: 'Orbit Techsol India Pvt Ltd',
    location: 'Delhi',
    period: 'Jan 2025 — May 2025',
    desc: 'Hands-on experience with routing and switching across enterprise networking setups.',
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

function useGlowTrack() {
  return (e) => {
    const el = e.currentTarget
    const r = el.getBoundingClientRect()
    el.style.setProperty('--mx', `${((e.clientX - r.left) / r.width) * 100}%`)
    el.style.setProperty('--my', `${((e.clientY - r.top) / r.height) * 100}%`)
  }
}

export default function Experience() {
  const onMove = useGlowTrack()
  return (
    <section id="experience" className="py-20 sm:py-28 scroll-mt-20 border-t border-[var(--line)]">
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
              Four roles spanning AI/ML engineering, RPA automation, and enterprise
              networking — each compounding into production software.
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

        <div className="grid gap-3 sm:gap-4">
          {experiences.map((exp, i) => (
            <motion.div
              key={exp.company + exp.period}
              onMouseMove={onMove}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.06, ease }}
              className={`bento-card ${exp.current ? 'soft-grad-bg' : ''}`}
            >
              <div className="bento-card-inner grid md:grid-cols-[1fr_2fr] gap-6 md:gap-10 py-6 sm:py-7">
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-[13px] text-[var(--muted-2)] font-mono">{exp.period}</span>
                    {exp.current && (
                      <span className="chip-green !py-[2px] !text-[10.5px]">Current</span>
                    )}
                  </div>
                  <p className="text-xs text-[var(--muted)]">{exp.location}</p>
                </div>
                <div>
                  <h3 className="font-display text-lg sm:text-xl font-semibold tracking-tight text-[var(--text)] leading-snug">
                    {exp.role}
                  </h3>
                  <p className="text-sm text-[var(--muted-2)] mt-0.5 mb-3">{exp.company}</p>
                  <p className="text-[14px] text-[var(--muted)] leading-relaxed max-w-2xl">
                    {exp.desc}
                  </p>
                </div>
              </div>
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
