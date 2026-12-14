import { motion } from 'framer-motion'
import { HiArrowUpRight } from 'react-icons/hi2'
import { HiOutlineAcademicCap, HiOutlineBadgeCheck } from 'react-icons/hi'

const certs = [
  { title: 'Certified Developer', issuer: 'Alibaba Cloud', kind: 'Achievement' },
  { title: 'Django & React Full Stack', issuer: 'Udemy', kind: 'Certification' },
  { title: 'Industry 4.0 & Industrial IoT', issuer: 'NPTEL', kind: 'Certification' },
  { title: 'Leadership & Team Effectiveness', issuer: 'NPTEL', kind: 'Certification' },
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

export default function Certifications() {
  const onMove = useGlowTrack()
  return (
    <section id="certifications" className="py-12 sm:py-16 scroll-mt-20 border-t border-[var(--line)]">
      <div className="container-x">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease }}
          className="mb-12 max-w-2xl"
        >
          <p className="eyebrow mb-4">Credentials</p>
          <h2 className="section-title mb-4">Certifications & awards</h2>
          <p className="section-lead">
            Formal recognition and continuing education that complements my shipping work.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-3 sm:gap-4">
          {certs.map((cert, i) => {
            const Icon = cert.kind === 'Achievement' ? HiOutlineBadgeCheck : HiOutlineAcademicCap
            return (
              <motion.div
                key={cert.title}
                onMouseMove={onMove}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.06, ease }}
                className="bento-card group"
              >
                <div className="bento-card-inner flex items-start gap-5">
                  <span className="shrink-0 w-11 h-11 rounded-lg border border-[var(--line)] bg-[var(--bg)] flex items-center justify-center text-[var(--accent-text)]">
                    <Icon className="w-5 h-5" />
                  </span>
                  <div className="grow">
                    <p className="text-[11px] uppercase tracking-[0.14em] text-[var(--muted)] mb-2">
                      {cert.kind}
                    </p>
                    <h3 className="font-display text-[17px] font-semibold tracking-tight leading-snug mb-1 text-[var(--text)]">
                      {cert.title}
                    </h3>
                    <p className="text-sm text-[var(--muted)]">{cert.issuer}</p>
                  </div>
                  <HiArrowUpRight className="w-4 h-4 text-[var(--muted)] shrink-0 opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all" />
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
