import { motion } from 'framer-motion'
import { HiOutlineMail, HiOutlineLocationMarker } from 'react-icons/hi'
import { HiArrowUpRight, HiOutlineSparkles } from 'react-icons/hi2'
import { VscGithub } from 'react-icons/vsc'
import { FaLinkedinIn, FaGem } from 'react-icons/fa'
import {
  SiPython, SiLangchain, SiFastapi, SiHuggingface, SiReact,
  SiDjango, SiFlask, SiOpencv, SiPandas, SiScikitlearn,
  SiDocker, SiTensorflow, SiPytorch,
} from 'react-icons/si'

const socials = [
  { icon: <VscGithub className="w-4 h-4" />, label: 'GitHub', href: 'https://github.com/HarshTekwani21' },
  { icon: <FaLinkedinIn className="w-4 h-4" />, label: 'LinkedIn', href: 'https://www.linkedin.com/in/harsh-tekwani-5ba60b23b' },
  { icon: <HiOutlineMail className="w-4 h-4" />, label: 'Email', href: 'mailto:harsht3kwani@gmail.com' },
]

const stats = [
  { v: '8', k: 'Client projects' },
  { v: '2024', k: 'Journal publication, co-author' },
]

const tools = [
  { name: 'Python', icon: <SiPython /> },
  { name: 'PyTorch', icon: <SiPytorch /> },
  { name: 'TensorFlow', icon: <SiTensorflow /> },
  { name: 'HuggingFace', icon: <SiHuggingface /> },
  { name: 'LangChain', icon: <SiLangchain /> },
  { name: 'Gemini', icon: <FaGem /> },
  { name: 'FastAPI', icon: <SiFastapi /> },
  { name: 'Django', icon: <SiDjango /> },
  { name: 'Flask', icon: <SiFlask /> },
  { name: 'Docker', icon: <SiDocker /> },
  { name: 'React', icon: <SiReact /> },
  { name: 'OpenCV', icon: <SiOpencv /> },
  { name: 'Pandas', icon: <SiPandas /> },
  { name: 'scikit-learn', icon: <SiScikitlearn /> },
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

function Card({ className = '', children, delay = 0 }) {
  const onMove = useGlowTrack()
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay, ease }}
      onMouseMove={onMove}
      className={`bento-card ${className}`}
    >
      {children}
    </motion.div>
  )
}

export default function Hero() {
  return (
    <section id="home" className="relative pt-24 pb-10 sm:pt-28 sm:pb-14">
      <div className="absolute inset-0 hero-ambient pointer-events-none -z-10" aria-hidden />
      <div className="absolute inset-0 subtle-grid pointer-events-none -z-10" aria-hidden />

      <div className="container-x">
        <div className="bento grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-3 sm:gap-4 auto-rows-[minmax(0,_auto)]">
          {/* --- NAME / INTRO (large, spans two rows on lg) --- */}
          <Card className="md:col-span-6 lg:col-span-8 lg:row-span-2">
            <div className="bento-card-inner flex flex-col justify-between gap-8 h-full">
              <div>
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.05, ease }}
                  className="flex items-center gap-2 mb-6"
                >
                  <span className="pulse-dot" />
                  <span className="text-xs text-[var(--muted-2)] tracking-wide">
                    Open to AI engineering roles & freelance pilots · Published co-author (2024)
                  </span>
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.05, ease }}
                  className="font-display font-semibold tracking-[-0.035em] leading-[0.98] text-[clamp(2.8rem,7vw,5.5rem)] mb-5"
                >
                  Harsh<br />Tekwani.
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.05, ease }}
                  className="font-display text-lg sm:text-xl font-medium text-[var(--muted-2)] max-w-xl mb-4"
                >
                  AI / ML engineer building agentic systems and
                  production-grade LLM pipelines.
                </motion.p>

                <motion.p
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.05, ease }}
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
                transition={{ duration: 0.6, delay: 0.05, ease }}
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

          {/* --- CODE MANIFESTO (row 1 right) --- */}
          <Card className="md:col-span-3 lg:col-span-4 soft-grad-bg" delay={0.1}>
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

          {/* --- CURRENTLY SHIPPING (row 2 right) --- */}
          <Card className="md:col-span-3 lg:col-span-4" delay={0.15}>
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

          {/* --- ROW 3 : Tech logos (6) + Stats (3) + Location (3) = 12 --- */}

          <Card className="md:col-span-6 lg:col-span-6 radial-fade-bl" delay={0.2}>
            <div className="bento-card-inner h-full">
              <p className="text-[11px] uppercase tracking-[0.16em] text-[var(--muted)] mb-5">
                Core toolkit
              </p>
              <div className="grid grid-cols-7 gap-2.5">
                {tools.map((t) => (
                  <div
                    key={t.name}
                    title={t.name}
                    className="aspect-square rounded-lg border border-[var(--line)] bg-[var(--bg)]/60 flex items-center justify-center text-[var(--muted-2)] hover:text-[var(--text)] hover:border-[var(--line-strong)] transition-colors"
                  >
                    <span className="text-lg sm:text-xl">{t.icon}</span>
                  </div>
                ))}
              </div>
            </div>
          </Card>

          <Card className="md:col-span-3 lg:col-span-3" delay={0.25}>
            <div className="bento-card-inner h-full">
              <p className="text-[11px] uppercase tracking-[0.16em] text-[var(--muted)] mb-4">
                By the numbers
              </p>
              <div className="grid grid-cols-1 gap-4">
                {stats.map((s) => (
                  <div key={s.k}>
                    <p className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--text)]">
                      {s.v}
                    </p>
                    <p className="text-[11px] text-[var(--muted)] mt-1 leading-snug">{s.k}</p>
                  </div>
                ))}
              </div>
            </div>
          </Card>

          <Card className="md:col-span-3 lg:col-span-3" delay={0.3}>
            <div className="bento-card-inner h-full flex flex-col">
              <p className="text-[11px] uppercase tracking-[0.16em] text-[var(--muted)] mb-4">
                Based in
              </p>
              <div className="flex items-start gap-3 mb-4">
                <HiOutlineLocationMarker className="w-5 h-5 text-[var(--accent-text)] shrink-0 mt-0.5" />
                <div>
                  <p className="font-display text-base text-[var(--text)] font-medium">
                    Faridabad · Gurugram, India
                  </p>
                  <p className="text-[12px] text-[var(--muted)] mt-0.5">
                    Open to Gurugram, remote & relocation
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
