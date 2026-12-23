import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { HiOutlineAcademicCap } from 'react-icons/hi'
import { HiOutlineBolt, HiOutlineCpuChip, HiOutlineBeaker } from 'react-icons/hi2'

const stats = [
  { value: 8, suffix: '', label: 'Client projects' },
  { value: 16, suffix: '+', label: 'Open-source repos' },
  { value: 15, suffix: '+', label: 'Technologies' },
  { value: 4, suffix: '', label: 'Companies' },
]

const now = [
  {
    icon: <HiOutlineCpuChip className="w-4 h-4" />,
    title: 'Agentic Text-to-SQL',
    desc: 'Building agents that translate natural language into trusted SQL for client dashboards.',
  },
  {
    icon: <HiOutlineBeaker className="w-4 h-4" />,
    title: 'OCR engine tuning',
    desc: 'Improving accuracy and throughput of production OCR for structured documents.',
  },
  {
    icon: <HiOutlineBolt className="w-4 h-4" />,
    title: 'Paper reproductions',
    desc: 'Rebuilding LoRA, ReAct and Transformer attention from scratch to deepen intuition.',
  },
]

const ease = [0.22, 1, 0.36, 1]

function Counter({ end, duration = 1.4 }) {
  const [count, setCount] = useState(end)
  const ref = useRef(null)
  const counted = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !counted.current) {
          counted.current = true
          const startTime = performance.now()
          const step = (now) => {
            const elapsed = (now - startTime) / 1000
            const progress = Math.min(elapsed / duration, 1)
            const eased = 1 - Math.pow(1 - progress, 3)
            setCount(Math.floor(end * eased))
            if (progress < 1) requestAnimationFrame(step)
          }
          requestAnimationFrame(step)
        }
      },
      { threshold: 0.3 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [end, duration])

  return <span ref={ref}>{count}</span>
}

function useGlowTrack() {
  return (e) => {
    const el = e.currentTarget
    const r = el.getBoundingClientRect()
    el.style.setProperty('--mx', `${((e.clientX - r.left) / r.width) * 100}%`)
    el.style.setProperty('--my', `${((e.clientY - r.top) / r.height) * 100}%`)
  }
}

export default function About() {
  const onMove = useGlowTrack()
  return (
    <section id="about" className="py-12 sm:py-16 scroll-mt-20 border-t border-[var(--line)]">
      <div className="container-x">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease }}
          className="mb-12 max-w-2xl"
        >
          <p className="eyebrow mb-4">About</p>
          <h2 className="section-title mb-5">
            Engineering intelligence into production software.
          </h2>
          <p className="section-lead">
            I'm an AI/ML engineer who ships end-to-end — comfortable from paper reproduction
            to fine-tuning to deploying FastAPI services. Earlier I automated enterprise
            workflows with Blue Prism and Python; today I build agents and retrieval
            pipelines at Tagbin.
          </p>
        </motion.div>

        <div className="bento grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-3 sm:gap-4">
          {/* Bio / role card */}
          <motion.div
            onMouseMove={onMove}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, ease }}
            className="bento-card md:col-span-6 lg:col-span-7 soft-grad-bg"
          >
            <div className="bento-card-inner h-full flex flex-col justify-between gap-7">
              <div>
                <p className="text-[11px] uppercase tracking-[0.16em] text-[var(--muted)] mb-3">
                  Role today
                </p>
                <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-tight leading-snug text-[var(--text)] mb-3">
                  AI / ML Engineer at <span className="text-[var(--accent-text)]">Tagbin</span>
                </h3>
                <p className="text-[14.5px] text-[var(--muted-2)] leading-relaxed">
                  Delivering agentic and Text-to-SQL systems and improving OCR engines for
                  public and private sector clients. Previously built OCR engines and
                  agentic pipelines as an apprentice, and automated enterprise workflows
                  with Blue Prism + Python.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-5 sm:gap-6 pt-6 border-t border-[var(--line)]">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[var(--muted)] mb-2">
                    Focus
                  </p>
                  <p className="text-sm text-[var(--text)] font-medium leading-snug">
                    Agentic systems · Finetuning · RAG · OCR
                  </p>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[var(--muted)] mb-2">
                    Education
                  </p>
                  <p className="inline-flex items-center gap-2 text-sm text-[var(--text)] font-medium">
                    <HiOutlineAcademicCap className="w-4 h-4 text-[var(--accent-text)]" />
                    MCA
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Stats card */}
          <motion.div
            onMouseMove={onMove}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, delay: 0.08, ease }}
            className="bento-card md:col-span-6 lg:col-span-5"
          >
            <div className="bento-card-inner h-full">
              <p className="text-[11px] uppercase tracking-[0.16em] text-[var(--muted)] mb-5">
                By the numbers
              </p>
              <div className="grid grid-cols-2 gap-5">
                {stats.map((s) => (
                  <div key={s.label} className="border-l border-[var(--line)] pl-4">
                    <p className="font-display text-3xl sm:text-4xl font-semibold tracking-tight leading-none text-[var(--text)]">
                      <Counter end={s.value} /><span>{s.suffix}</span>
                    </p>
                    <p className="text-[12px] text-[var(--muted)] mt-2">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Now cards */}
          {now.map((n, i) => (
            <motion.div
              key={n.title}
              onMouseMove={onMove}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: 0.15 + i * 0.07, ease }}
              className="bento-card md:col-span-2 lg:col-span-4"
            >
              <div className="bento-card-inner h-full">
                <div className="flex items-center gap-2 mb-4 text-[var(--accent-text)]">
                  {n.icon}
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[var(--muted)]">
                    Now
                  </p>
                </div>
                <h3 className="font-display text-base font-medium text-[var(--text)] mb-2">
                  {n.title}
                </h3>
                <p className="text-[13.5px] text-[var(--muted)] leading-relaxed">
                  {n.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
