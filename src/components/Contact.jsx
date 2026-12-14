import { motion } from 'framer-motion'
import { HiArrowUpRight, HiOutlineDocumentText } from 'react-icons/hi2'
import { VscGithub } from 'react-icons/vsc'
import { FaLinkedinIn } from 'react-icons/fa'

const links = [
  { icon: <FaLinkedinIn className="w-4 h-4" />, label: 'LinkedIn', href: 'https://linkedin.com/in/harshtekwani' },
  { icon: <VscGithub className="w-4 h-4" />, label: 'GitHub', href: 'https://github.com/HarshTekwani21' },
  { icon: <HiOutlineDocumentText className="w-4 h-4" />, label: 'Resume', href: '/cv.pdf' },
]

const ease = [0.22, 1, 0.36, 1]

export default function Contact() {
  return (
    <section id="contact" className="py-24 sm:py-32 scroll-mt-20 border-t border-[var(--line)]">
      <div className="container-x">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease }}
          className="eyebrow mb-6"
        >
          Contact
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, delay: 0.05, ease }}
          className="font-display font-semibold tracking-[-0.03em] leading-[1.05] text-[clamp(2.25rem,6vw,4.5rem)] mb-6 max-w-3xl"
        >
          Let's build something together.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, delay: 0.15, ease }}
          className="section-lead mb-10"
        >
          Have a project, a research question, or a role in mind? I'd love to hear
          about it. The fastest way to reach me is email.
        </motion.p>

        <motion.a
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, delay: 0.25, ease }}
          href="mailto:harsht3kwani@gmail.com"
          className="group inline-flex items-center gap-3 font-display text-[clamp(1.25rem,3vw,1.8rem)] font-medium tracking-tight text-[var(--text)] mb-12 link-underline"
        >
          harsht3kwani@gmail.com
          <span className="flex items-center justify-center w-10 h-10 rounded-full bg-[var(--surface)] border border-[var(--line-strong)] transition-colors group-hover:bg-[var(--accent)] group-hover:border-[var(--accent)] group-hover:text-[var(--accent-ink)]">
            <HiArrowUpRight className="w-4 h-4" />
          </span>
        </motion.a>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="flex flex-wrap gap-3"
        >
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
        </motion.div>
      </div>
    </section>
  )
}
