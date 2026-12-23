import { motion } from 'framer-motion'
import { HiArrowUpRight } from 'react-icons/hi2'
import { HiOutlineAcademicCap, HiOutlineBookOpen } from 'react-icons/hi'

const items = [
  {
    kind: 'Journal publication · 2024',
    title: 'A Comparative Review of AI-driven 3D Modelling for Simplified Photogrammetry and Object Acquisition',
    issuer: 'Journal of Artificial Intelligence Research & Advances, Vol. 11, Issue 2, pp. 21–32',
    detail: 'Surya Pratap, Suhail Javed Quraishi, Harsh Tekwani, Ratnesh Chandra — comparative review of AI-driven 3D modelling approaches, including NeRF-based methods, for simplified photogrammetry and object acquisition.',
    href: 'https://journals.stmjournals.com/joaira/article=2024/view=155871/',
    icon: HiOutlineBookOpen,
  },
  {
    kind: 'Education',
    title: 'Master of Computer Applications (MCA)',
    issuer: 'Manav Rachna International Institute of Research and Studies · 2023–2025 · CGPA 7.79',
    detail: 'Research interests: core and applied AI — agentic systems, RAG, document AI, and LLM evaluation.',
    icon: HiOutlineAcademicCap,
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

export default function Certifications() {
  const onMove = useGlowTrack()
  return (
    <section id="publications" className="py-12 sm:py-16 scroll-mt-20 border-t border-[var(--line)]">
      <div className="container-x">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease }}
          className="mb-12 max-w-2xl"
        >
          <p className="eyebrow mb-4">Research</p>
          <h2 className="section-title mb-4">Publications & education</h2>
          <p className="section-lead">
            Peer-reviewed research alongside production AI engineering.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-3 sm:gap-4">
          {items.map((item, i) => {
            const Icon = item.icon
            const Wrapper = item.href ? 'a' : 'div'
            const wrapperProps = item.href
              ? { href: item.href, target: '_blank', rel: 'noreferrer' }
              : {}
            return (
              <motion.div
                key={item.title}
                onMouseMove={onMove}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.06, ease }}
                className="bento-card group"
              >
                <Wrapper {...wrapperProps} className="bento-card-inner flex items-start gap-5">
                  <span className="shrink-0 w-11 h-11 rounded-lg border border-[var(--line)] bg-[var(--bg)] flex items-center justify-center text-[var(--accent-text)]">
                    <Icon className="w-5 h-5" />
                  </span>
                  <div className="grow">
                    <p className="text-[11px] uppercase tracking-[0.14em] text-[var(--muted)] mb-2">
                      {item.kind}
                    </p>
                    <h3 className="font-display text-[17px] font-semibold tracking-tight leading-snug mb-1 text-[var(--text)]">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[var(--muted)] mb-2">{item.issuer}</p>
                    <p className="text-[13.5px] text-[var(--muted)] leading-relaxed">{item.detail}</p>
                  </div>
                  {item.href && (
                    <HiArrowUpRight className="w-4 h-4 text-[var(--muted)] shrink-0 opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all" />
                  )}
                </Wrapper>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
