import { motion } from 'framer-motion'
import { HiOutlineMail } from 'react-icons/hi'
import { HiArrowUpRight, HiOutlineArrowDown } from 'react-icons/hi2'
import { VscGithub } from 'react-icons/vsc'
import { FaLinkedinIn } from 'react-icons/fa'

const socials = [
  { icon: <VscGithub className="w-4 h-4" />, label: 'GitHub', href: 'https://github.com/HarshTekwani21' },
  { icon: <FaLinkedinIn className="w-4 h-4" />, label: 'LinkedIn', href: 'https://linkedin.com/in/harshtekwani' },
  { icon: <HiOutlineMail className="w-4 h-4" />, label: 'Email', href: 'mailto:harsht3kwani@gmail.com' },
]

const highlights = [
  { k: 'Role', v: 'AI/ML Engineer' },
  { k: 'Company', v: 'Tagbin' },
  { k: 'Based in', v: 'Gurugram, IN' },
  { k: 'Available for', v: 'Collaborations' },
]

const ease = [0.22, 1, 0.36, 1]

export default function Hero() {
  return (
    <section id="home" className="relative min-h-[88vh] flex flex-col justify-center pt-32 pb-20">
      <div className="absolute inset-0 subtle-grid pointer-events-none -z-10" aria-hidden />

      <div className="container-x w-full">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
          className="flex items-center gap-2 mb-7"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--accent)] opacity-60" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--accent)]" />
          </span>
          <span className="text-xs text-[var(--muted)] tracking-wide">
            Available for new engagements
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease }}
          className="font-display font-semibold tracking-[-0.03em] leading-[1.02] text-[clamp(2.8rem,7vw,5.25rem)] mb-6 max-w-4xl"
        >
          Harsh Tekwani
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease }}
          className="font-display text-xl sm:text-2xl font-medium text-[var(--muted-2)] mb-6 max-w-2xl"
        >
          AI / ML Engineer building agentic systems and production-grade LLM pipelines.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease }}
          className="section-lead mb-10"
        >
          I design and ship end-to-end AI solutions — from finetuning and RAG to
          Text-to-SQL and OCR services — for public and private sector clients at Tagbin.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease }}
          className="flex flex-wrap items-center gap-3 mb-14"
        >
          <a href="#work" className="btn-primary">
            View selected work
            <HiArrowUpRight className="w-4 h-4" />
          </a>
          <a href="#contact" className="btn-ghost">
            Get in touch
          </a>
          <div className="flex items-center gap-2 ml-1">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer"
                aria-label={s.label}
                className="icon-btn"
              >
                {s.icon}
              </a>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.5, ease }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-[var(--line)] border border-[var(--line)] rounded-xl overflow-hidden max-w-3xl"
        >
          {highlights.map((h) => (
            <div key={h.k} className="bg-[var(--bg)] p-4 sm:p-5">
              <p className="text-[11px] uppercase tracking-[0.14em] text-[var(--muted)] mb-1.5">{h.k}</p>
              <p className="text-sm sm:text-[15px] font-medium text-[var(--text)]">{h.v}</p>
            </div>
          ))}
        </motion.div>

        <motion.a
          href="#about"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.6 }}
          className="inline-flex items-center gap-2 mt-14 text-[12px] text-[var(--muted)] hover:text-[var(--text)] transition-colors"
        >
          <HiOutlineArrowDown className="w-3.5 h-3.5" />
          Scroll
        </motion.a>
      </div>
    </section>
  )
}
