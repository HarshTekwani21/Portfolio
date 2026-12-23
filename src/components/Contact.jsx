import { motion } from 'framer-motion'
import { HiArrowUpRight, HiOutlineDocumentText } from 'react-icons/hi2'
import { VscGithub } from 'react-icons/vsc'
import { FaLinkedinIn } from 'react-icons/fa'

const links = [
  { icon: <FaLinkedinIn className="w-4 h-4" />, label: 'LinkedIn', href: 'https://www.linkedin.com/in/harsh-tekwani-5ba60b23b' },
  { icon: <VscGithub className="w-4 h-4" />, label: 'GitHub', href: 'https://github.com/HarshTekwani21' },
  { icon: <HiOutlineDocumentText className="w-4 h-4" />, label: 'Resume', href: '/cv.pdf' },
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

export default function Contact() {
  const onMove = useGlowTrack()
  return (
    <section id="contact" className="py-14 sm:py-20 scroll-mt-20 border-t border-[var(--line)]">
      <div className="container-x">
        <motion.div
          onMouseMove={onMove}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease }}
          className="bento-card soft-grad-bg"
        >
          <div className="bento-card-inner p-8 sm:p-14">
            <p className="eyebrow mb-6">Contact</p>

            <h2 className="font-display font-semibold tracking-[-0.03em] leading-[1.03] text-[clamp(2.25rem,6vw,4.5rem)] mb-6 max-w-3xl">
              Let's build something together.
            </h2>

            <p className="section-lead mb-10">
              Have a project, a research question, or a role in mind? I'd love to hear
              about it. The fastest way to reach me is email.
            </p>

            <a
              href="mailto:harsht3kwani@gmail.com"
              className="group inline-flex items-center gap-3 font-display text-[clamp(1.25rem,3vw,1.9rem)] font-medium tracking-tight text-[var(--text)] mb-10 link-underline"
            >
              harsht3kwani@gmail.com
              <span className="flex items-center justify-center w-10 h-10 rounded-full bg-[var(--surface)] border border-[var(--line-strong)] transition-colors group-hover:bg-[var(--accent)] group-hover:border-[var(--accent)] group-hover:text-[var(--accent-ink)]">
                <HiArrowUpRight className="w-4 h-4" />
              </span>
            </a>

            <div className="flex flex-wrap gap-3">
              {links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith('http') ? '_blank' : undefined}
                  rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
                  className="btn-ghost"
                >
                  {link.icon}
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
