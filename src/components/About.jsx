import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

const stats = [
  { value: 2, suffix: '+', label: 'Years of experience' },
  { value: 10, suffix: '+', label: 'AI projects shipped' },
  { value: 15, suffix: '+', label: 'Technologies' },
  { value: 4, suffix: '', label: 'Companies' },
]

const focus = [
  { k: 'Role', v: 'AI / ML Engineer at Tagbin' },
  { k: 'Focus', v: 'Agentic systems · Finetuning · RAG' },
  { k: 'Education', v: 'Master of Computer Applications (MCA)' },
]

const ease = [0.22, 1, 0.36, 1]

function Counter({ end, duration = 1.4 }) {
  const [count, setCount] = useState(0)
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

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-28 scroll-mt-20 border-t border-[var(--line)]">
      <div className="container-x">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease }}
          className="mb-14 max-w-2xl"
        >
          <p className="eyebrow mb-4">About</p>
          <h2 className="section-title mb-5">
            Engineering intelligence into production software.
          </h2>
          <p className="section-lead">
            AI/ML Engineer at Tagbin, delivering agentic and Text-to-SQL systems and
            improving OCR engines for public and private sector clients. Previously
            automated enterprise workflows with RPA — integrating Python with Blue
            Prism — and built OCR engines and agentic pipelines earlier in my career.
            An MCA graduate who ships production AI end to end: from finetuning and
            RAG pipelines to FastAPI services in deployment.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-[1fr_1.1fr] gap-8 items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease }}
            className="tile p-7 sm:p-8"
          >
            <p className="text-xs uppercase tracking-[0.16em] text-[var(--muted)] mb-5">
              Current snapshot
            </p>
            <dl className="space-y-5">
              {focus.map((f) => (
                <div key={f.k} className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 sm:gap-6 pb-4 border-b border-[var(--line)] last:border-0 last:pb-0">
                  <dt className="text-sm text-[var(--muted)] shrink-0">{f.k}</dt>
                  <dd className="text-sm sm:text-right text-[var(--text)] font-medium max-w-sm">{f.v}</dd>
                </div>
              ))}
            </dl>
          </motion.div>

          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.06, ease }}
                className="tile p-6"
              >
                <p className="font-display text-3xl sm:text-4xl font-semibold tracking-tight leading-none mb-3 text-[var(--text)]">
                  <Counter end={stat.value} duration={1.3 + i * 0.15} />
                  <span>{stat.suffix}</span>
                </p>
                <p className="text-[13px] text-[var(--muted)] leading-snug">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
