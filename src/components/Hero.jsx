import { motion } from 'framer-motion'
import { HiOutlineMail, HiOutlineLocationMarker } from 'react-icons/hi'
import { HiArrowUpRight, HiOutlineSparkles } from 'react-icons/hi2'
import { VscGithub } from 'react-icons/vsc'
import { FaLinkedinIn } from 'react-icons/fa'

const socials = [
  { icon: <VscGithub className="w-4 h-4" />, label: 'GitHub', href: 'https://github.com/HarshTekwani21' },
  { icon: <FaLinkedinIn className="w-4 h-4" />, label: 'LinkedIn', href: 'https://linkedin.com/in/harshtekwani' },
  { icon: <HiOutlineMail className="w-4 h-4" />, label: 'Email', href: 'mailto:harsht3kwani@gmail.com' },
]

const stats = [
  { v: '8', k: 'Client projects' },
  { v: '16+', k: 'Open-source repos' },
  { v: '3', k: 'Paper repros' },
]

const ease = [0.22, 1, 0.36, 1]

function useGlowTrack() {
  const onMove = (e) => {
    const el = e.currentTarget
    const r = el.getBoundingClientRect()
    el.style.setProperty('--mx', `${((e.clientX - r.left) / r.width) * 100}%`)
    el.style.setProperty('--my', `${((e.clientY - r.top) / r.height) * 100}%`)
  }
  return onMove
}

function Card({ className = '', children, interactive = true }) {
  const onMove = useGlowTrack()
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease }}
      onMouseMove={interactive ? onMove : undefined}
      className={`bento-card ${className}`}
    >
      {children}
    </motion.div>
  )
}

export default function Hero() {
  return (
    <section id="home" className="relative pt-28 pb-16 sm:pt-36 sm:pb-24">
      <div className="absolute inset-0 hero-ambient pointer-events-none -z-10" aria-hidden />
      <div className="absolute inset-0 subtle-grid pointer-events-none -z-10" aria-hidden />

      <div className="container-x">
        <div className="bento grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-3 sm:gap-4">
          {/* --- NAME / INTRO (large) --- */}
          <Card className="md:col-span-6 lg:col-span-8 lg:row-span-2">
            <div className="bento-card-inner flex flex-col justify-between gap-8 h-full">
              <div>
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1, ease }}
                  className="flex items-center gap-2 mb-6"
                >
                  <span className="pulse-dot" />
                  <span className="text-xs text-[var(--muted-2)] tracking-wide">
                    Available for new engagements
                  </span>
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.15, ease }}
                  className="font-display font-semibold tracking-[-0.035em] leading-[0.98] text-[clamp(2.8rem,7vw,5.5rem)] mb-5"
                >
                  Harsh<br />Tekwani.
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.25, ease }}
                  className="font-display text-lg sm:text-xl font-medium text-[var(--muted-2)] max-w-xl mb-4"
                >
                  AI / ML engineer building agentic systems and
                  production-grade LLM pipelines.
                </motion.p>

                <motion.p
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.35, ease }}
                  className="text-[15px] text-[var(--muted)] leading-relaxed max-w-lg"
                >
                  I design and ship end-to-end AI — from fine-tuning and RAG to
                  Text-to-SQL and OCR services — for public and private sector
                  clients at <span className="text-[var(--text)] font-medium">Tagbin</span>.
                </motion.p>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.45, ease }}
                className="flex flex-wrap items-center gap-2.5"
              >
                <a href="#work" className="btn-primary">
                  View selected work
                  <HiArrowUpRight className="w-4 h-4" />
                </a>
                <a href="#contact" className="btn-ghost">
                  Get in touch
                </a>
                <div className="flex items-center gap-1.5 ml-1">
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
            </div>
          </Card>

          {/* --- MINI CODE / MANIFESTO CARD --- */}
          <Card className="md:col-span-3 lg:col-span-4 soft-grad-bg">
            <div className="bento-card-inner flex flex-col h-full">
              <div className="flex items-center gap-2 mb-5">
                <span className="w-2.5 h-2.5 rounded-full bg-[var(--line-strong)]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[var(--line-strong)]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[var(--line-strong)]" />
                <span className="mono text-[10px] tracking-[0.12em] text-[var(--muted)] ml-2">
                  manifesto.py
                </span>
              </div>
              <pre className="mono text-[12.5px] leading-relaxed text-[var(--muted-2)] grow overflow-hidden">
<span className="text-[var(--accent-text)]">def</span> <span className="text-[var(--text)]">build</span>(problem):{"\n"}
    assert problem.is_real(){"\n"}
    stack = pick_minimum(){"\n"}
    return ship({"\n"}
      stack, with_tests=<span className="text-[var(--accent-2)]">True</span>,{"\n"}
      observability=<span className="text-[var(--accent-2)]">True</span>,{"\n"}
    )<span className="caret" />
              </pre>
            </div>
          </Card>

          {/* --- CURRENTLY BUILDING / FOCUS CARD --- */}
          <Card className="md:col-span-3 lg:col-span-4">
            <div className="bento-card-inner flex flex-col h-full">
              <div className="flex items-center gap-2 mb-5">
                <HiOutlineSparkles className="w-4 h-4 text-[var(--accent-text)]" />
                <p className="text-[11px] uppercase tracking-[0.16em] text-[var(--muted)]">
                  Currently shipping
                </p>
              </div>
              <h3 className="font-display text-base sm:text-lg font-medium text-[var(--text)] leading-snug mb-3">
                Agentic Text-to-SQL and OCR pipelines for public and private sector clients.
              </h3>
              <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
                <span className="chip">Agents</span>
                <span className="chip">Text-to-SQL</span>
                <span className="chip">OCR</span>
                <span className="chip">RAG</span>
              </div>
            </div>
          </Card>

          {/* --- STATS CARD --- */}
          <Card className="md:col-span-3 lg:col-span-5 radial-fade-bl">
            <div className="bento-card-inner h-full">
              <p className="text-[11px] uppercase tracking-[0.16em] text-[var(--muted)] mb-4">
                By the numbers
              </p>
              <div className="grid grid-cols-3 gap-4">
                {stats.map((s) => (
                  <div key={s.k}>
                    <p className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--text)]">
                      {s.v}
                    </p>
                    <p className="text-[11px] text-[var(--muted)] mt-1 leading-snug">{s.k}</p>
                  </div>
                ))}
              </div>
              <svg
                viewBox="0 0 220 34"
                className="w-full h-10 mt-5"
                preserveAspectRatio="none"
                aria-hidden
              >
                <defs>
                  <linearGradient id="spark" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M0 28 L20 22 L40 25 L60 18 L80 20 L100 14 L120 16 L140 10 L160 12 L180 6 L200 8 L220 2"
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="1.4"
                />
                <path
                  d="M0 28 L20 22 L40 25 L60 18 L80 20 L100 14 L120 16 L140 10 L160 12 L180 6 L200 8 L220 2 L220 34 L0 34 Z"
                  fill="url(#spark)"
                />
              </svg>
            </div>
          </Card>

          {/* --- LOCATION / ROLE CARD --- */}
          <Card className="md:col-span-3 lg:col-span-3">
            <div className="bento-card-inner h-full flex flex-col">
              <p className="text-[11px] uppercase tracking-[0.16em] text-[var(--muted)] mb-4">
                Based in
              </p>
              <div className="flex items-start gap-3 mb-4">
                <HiOutlineLocationMarker className="w-5 h-5 text-[var(--accent-text)] shrink-0 mt-0.5" />
                <div>
                  <p className="font-display text-base text-[var(--text)] font-medium">
                    Gurugram, India
                  </p>
                  <p className="text-[12px] text-[var(--muted)] mt-0.5">
                    Open to remote collaborations worldwide
                  </p>
                </div>
              </div>
              <div className="mt-auto border-t border-[var(--line)] pt-4">
                <p className="text-[11px] text-[var(--muted)]">Current role</p>
                <p className="text-sm text-[var(--text)] mt-1">
                  AI / ML Engineer @ <span className="text-[var(--accent-text)]">Tagbin</span>
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}
