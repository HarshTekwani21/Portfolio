import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiArrowUpRight, HiChevronLeft, HiChevronRight, HiXMark } from 'react-icons/hi2'
import { VscGithub } from 'react-icons/vsc'

const applied = [
  {
    id: 'grounded-or-not',
    title: 'Grounded or Not — Answer Checker',
    desc: 'Deterministic checker that labels each claim in an AI answer as supported, partially supported, unsupported or contradicted by a reference document — with evidence, reasons, examples and tests. No paid API needed.',
    tags: ['LLM Evaluation', 'Python', 'Testing'],
    status: 'Shipped',
    github: 'https://github.com/HarshTekwani21/groundedornot',
  },
  {
    id: 'image-moderation',
    title: 'AI Image Moderation Pipeline',
    desc: 'FastAPI with async worker queues, Google Vision and Gemini checks, FAISS duplicate detection, a rule engine, and a human review workflow — scalable moderation decisions with auditable trails.',
    tags: ['FastAPI', 'Gemini', 'Google Vision', 'FAISS'],
    status: 'Shipped',
    github: 'https://github.com/HarshTekwani21/Image_Moderation',
  },
  {
    id: 'ai-art-nano',
    title: 'AI ART Nano',
    desc: 'Kids-friendly 3-word art generator — CSV-constrained word selection, LLM-crafted sentence, Gemini image generation. FastAPI + single-file UI.',
    tags: ['FastAPI', 'Gemini', 'LLM'],
    status: 'Shipped',
    github: 'https://github.com/HarshTekwani21/ai-art-nano',
  },
  {
    id: 'taskbotix',
    title: 'TaskBotIX — Multi-Agent System',
    desc: 'Create and manage document-grounded AI agents with Groq and Ollama. Multi-user auth, per-user agent workspaces, FastAPI backend.',
    tags: ['AI Agents', 'FastAPI', 'Ollama'],
    status: 'Shipped',
    github: 'https://github.com/HarshTekwani21/TaskBotIX',
  },
  {
    id: 'web-file-chatbot',
    title: 'Web & File Chatbot',
    desc: 'Chatbot grounded in both live web content and uploaded documents — web scraping merged with file-based RAG for sourced replies.',
    tags: ['RAG', 'FastAPI', 'LangChain'],
    status: 'Shipped',
    github: 'https://github.com/HarshTekwani21/Web_and_File_Chatbot',
  },
  {
    id: 'chatbot-voice-rag',
    title: 'Voice RAG Chatbot',
    desc: 'Voice-driven retrieval chatbot — speech-to-text, document retrieval, text-to-speech, for hands-free conversations over your knowledge base.',
    tags: ['Voice', 'RAG', 'STT / TTS'],
    status: 'Shipped',
    github: 'https://github.com/HarshTekwani21/Chatbot_Voice_Rag',
  },
  {
    id: 'ocr-service',
    title: 'OCR Microservice',
    desc: 'High-performance OCR service extracting text from images and PDFs with multi-language support — REST API with structured JSON, Docker-ready.',
    tags: ['OCR', 'FastAPI', 'Docker'],
    status: 'Shipped',
    github: 'https://github.com/HarshTekwani21/Ocr_Service',
  },
  {
    id: 'diffusor-imageart',
    title: 'Diffusor ImageArt Generation',
    desc: 'Text-to-image studio powered by FLUX 9B and Google Nano Banana via Hugging Face Diffusers — generation and intelligent image editing on CUDA.',
    tags: ['Diffusion', 'FLUX', 'PyTorch'],
    status: 'Shipped',
    github: 'https://github.com/HarshTekwani21/Diffusor_ImageArt_Genration',
  },
  {
    id: 'excel-chatbot',
    title: 'Excel Chatbot',
    desc: 'Ask Excel sheets questions in plain English — an LLM translates natural queries into pandas operations to surface insights.',
    tags: ['Excel', 'Pandas', 'LLM'],
    status: 'Shipped',
    github: 'https://github.com/HarshTekwani21/Excel_Based_Chatbot',
  },
  {
    id: 'doc-chatbot-groq',
    title: 'Document ChatBot — Groq × Ollama',
    desc: 'Document Q&A combining Groq hosted inference with local Ollama — fast cloud LLMs for heavy lifts, private on-device models for sensitive context.',
    tags: ['Groq', 'Ollama', 'RAG'],
    status: 'Shipped',
    github: 'https://github.com/HarshTekwani21/Document-ChatBot-using-Groq-and-Ollama',
  },
]

const client = [
  {
    id: 'ladakh-tourism-chatbot',
    title: 'Ladakh Tourism Chatbot',
    desc: 'Conversational assistant for the Ladakh Tourism department — helps travellers plan itineraries, discover destinations, and surface practical travel information through a grounded LLM chat interface.',
    tags: ['LLM', 'RAG', 'Tourism'],
    sector: 'Government',
    client: 'Ladakh Tourism',
  },
  {
    id: 'moc-chatbot',
    title: 'MoC Chatbot',
    desc: 'Information chatbot for the Ministry of Culture — answers citizen and stakeholder queries about schemes, programmes, and departmental information, grounded in official sources.',
    tags: ['LLM', 'RAG', 'Citizen Services'],
    sector: 'Government',
    client: 'Ministry of Culture',
  },
  {
    id: 'mpmkvvcl-dashboards',
    title: 'MPMKVVCL Analytical Dashboards & Reports',
    desc: 'Analytics platform for Madhya Pradesh Madhya Kshetra Vidyut Vitaran Co. Ltd. — operational dashboards and scheduled reports on consumption, outages, and distribution performance across the service area.',
    tags: ['Analytics', 'Dashboards', 'Reports'],
    sector: 'Utilities',
    client: 'MPMKVVCL',
  },
  {
    id: 'mgmd-image-moderation',
    title: 'MGMD Image Moderation',
    desc: 'Automated image moderation pipeline for the Mera Gaon Meri Dharohar cultural heritage programme — vision checks, policy rules, and a human review loop vetting user-submitted village heritage photos at scale.',
    tags: ['Moderation', 'Vision', 'Rule Engine', 'Review Loop'],
    sector: 'Government · Culture',
    client: 'Ministry of Culture — MGMD',
  },
  {
    id: 'cbse-ai-art-kiosk',
    title: 'CBSE AI Art Kiosk',
    desc: 'Interactive AI art kiosk for CBSE events — prompt-to-image generation on a touchscreen experience designed for student engagement at exhibitions and expos.',
    tags: ['Generative Art', 'Kiosk', 'Edu-tech'],
    sector: 'Education',
    client: 'CBSE',
  },
  {
    id: 'cbse-magic-mirror',
    title: 'CBSE Magic Mirror Kiosk',
    desc: 'Generative "magic mirror" kiosk for CBSE activations — real-time computer vision transforms the visitor\'s reflection with AI effects for an interactive installation experience.',
    tags: ['Computer Vision', 'Kiosk', 'Real-time'],
    sector: 'Education',
    client: 'CBSE',
  },
  {
    id: 'modoner-dpr-analyser',
    title: 'MoDoNER / IndiaAI DPR Analyser',
    desc: 'AI-powered Detailed Project Report analyser for the Ministry of Development of North Eastern Region and the IndiaAI initiative — LLM pipeline that extracts, summarises, and cross-checks DPR submissions for faster review.',
    tags: ['LLM', 'Document AI', 'Summarisation'],
    sector: 'Government · Policy',
    client: 'MoDoNER / IndiaAI',
  },
  {
    id: 'mgmd-stock-videos',
    title: 'MGMD Automated Stock Videos',
    desc: 'Automated video generation pipeline for MGMD submissions — stitches heritage photos into produced stock-style videos with transitions, overlays, and soundtracks.',
    tags: ['Video Gen', 'Automation', 'Pipelines'],
    sector: 'Government · Culture',
    client: 'Ministry of Culture — MGMD',
  },
]

const research = [
  {
    id: 'reverseforge',
    title: 'ReverseForge',
    desc: 'Binary analysis and crackme reversing workbench — PE/ELF parsing, entropy/strings, a custom VM solver, and .pyc inspection in stdlib Python.',
    tags: ['Reverse Engineering', 'Binary', 'Security'],
    status: 'Research',
    github: 'https://github.com/HarshTekwani21/reverseforge',
  },
  {
    id: 'agentforge',
    title: 'AgentForge',
    desc: 'Multi-agent task system with Planner, Researcher, Executor, Reviewer — sandboxed tools and an offline rule-based backend for deterministic agent loops.',
    tags: ['Multi-Agent', 'Agents', 'Python'],
    status: 'Research',
    github: 'https://github.com/HarshTekwani21/agentforge',
  },
  {
    id: 'tinylm',
    title: 'TinyLM',
    desc: 'Train a small character-level GPT from scratch in PyTorch on CPU — full training loop, perplexity evaluation, checkpoint-based generation.',
    tags: ['PyTorch', 'GPT', 'From Scratch'],
    status: 'Research',
    github: 'https://github.com/HarshTekwani21/tinylm',
  },
  {
    id: 'lora-forge',
    title: 'LoRA Forge',
    desc: 'Hand-rolled parameter-efficient fine-tuning (LoRA) of a tiny GPT in PyTorch — base-vs-tuned evaluation and mergeable adapters.',
    tags: ['LoRA', 'Finetuning', 'PyTorch'],
    status: 'Research',
    github: 'https://github.com/HarshTekwani21/lora-forge',
  },
  {
    id: 'lora-reproduction',
    title: 'LoRA — Paper Reproduction',
    desc: 'Reproduction of LoRA (arXiv:2106.09685) with an original NumPy implementation — rank sweep compared against full fine-tuning.',
    tags: ['Paper', 'NumPy', 'LoRA'],
    status: 'Paper repro',
    github: 'https://github.com/HarshTekwani21/lora-reproduction',
  },
  {
    id: 'react-reproduction',
    title: 'ReAct — Paper Reproduction',
    desc: 'Reproduction of ReAct (arXiv:2210.03629) — the original Thought-Action-Observation agent loop with calculator and doc-search tools.',
    tags: ['Paper', 'ReAct', 'Agents'],
    status: 'Paper repro',
    github: 'https://github.com/HarshTekwani21/react-reproduction',
  },
  {
    id: 'attention-reproduction',
    title: 'Attention Is All You Need',
    desc: 'Reproduction of the Transformer paper (arXiv:1706.03762) — scaled dot-product and multi-head attention from scratch in NumPy.',
    tags: ['Paper', 'Transformers', 'NumPy'],
    status: 'Paper repro',
    github: 'https://github.com/HarshTekwani21/attention-reproduction',
  },
]

const ease = [0.22, 1, 0.36, 1]

function statusChip(status) {
  if (status === 'Shipped') return 'chip-green'
  return 'chip-accent'
}

function useGlowTrack() {
  return (e) => {
    const el = e.currentTarget
    const r = el.getBoundingClientRect()
    el.style.setProperty('--mx', `${((e.clientX - r.left) / r.width) * 100}%`)
    el.style.setProperty('--my', `${((e.clientY - r.top) / r.height) * 100}%`)
  }
}

function Card({ p, i }) {
  const onMove = useGlowTrack()
  return (
    <motion.a
      href={p.github}
      target="_blank"
      rel="noreferrer"
      onMouseMove={onMove}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: Math.min(i, 5) * 0.05, ease }}
      className="bento-card group flex flex-col h-full"
    >
      <div className="bento-card-inner flex flex-col h-full">
        <div className="flex items-start justify-between mb-4">
          <span className={`${statusChip(p.status)} !py-[3px] !text-[10.5px]`}>{p.status}</span>
          <HiArrowUpRight className="w-4 h-4 text-[var(--muted)] transition-all duration-300 group-hover:text-[var(--accent-text)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </div>
        <h3 className="font-display text-[17px] font-semibold tracking-tight leading-snug mb-2 text-[var(--text)]">
          {p.title}
        </h3>
        <p className="text-[13.5px] text-[var(--muted)] leading-relaxed mb-5 grow">{p.desc}</p>
        <div className="flex flex-wrap gap-1.5">
          {p.tags.map((t) => (
            <span key={t} className="chip">{t}</span>
          ))}
        </div>
      </div>
    </motion.a>
  )
}

function ClientCard({ p, i }) {
  const onMove = useGlowTrack()
  return (
    <motion.div
      onMouseMove={onMove}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: Math.min(i, 5) * 0.05, ease }}
      className="bento-card group flex flex-col h-full"
    >
      <div className="bento-card-inner flex flex-col h-full">
        <div className="flex items-start justify-between gap-3 mb-4">
          <span className="chip-accent !py-[3px] !text-[10.5px]">Client · Tagbin</span>
          <span className="text-[10px] uppercase tracking-[0.12em] text-[var(--muted)] text-right leading-tight">
            {p.sector}
          </span>
        </div>
        <h3 className="font-display text-[17px] font-semibold tracking-tight leading-snug mb-1 text-[var(--text)]">
          {p.title}
        </h3>
        <p className="text-[11px] text-[var(--muted)] mb-3 uppercase tracking-[0.1em]">
          {p.client}
        </p>
        <p className="text-[13.5px] text-[var(--muted)] leading-relaxed mb-5 grow">{p.desc}</p>
        <div className="flex flex-wrap gap-1.5">
          {p.tags.map((t) => (
            <span key={t} className="chip">{t}</span>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

const PAGE_SIZE = 6

function Group({ title, items, CardComp, modalTitle, headerExtra }) {
  const [page, setPage] = useState(0)
  const [open, setOpen] = useState(false)
  const totalPages = Math.max(1, Math.ceil(items.length / PAGE_SIZE))
  const safePage = Math.min(page, totalPages - 1)
  const visible = items.slice(safePage * PAGE_SIZE, safePage * PAGE_SIZE + PAGE_SIZE)
  const paginated = items.length > PAGE_SIZE

  useEffect(() => {
    if (!open) return
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [open])

  return (
    <div className="mb-12 last:mb-0">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div className="flex items-baseline gap-3 min-w-0">
          <h3 className="font-display text-sm font-semibold uppercase tracking-[0.14em] text-[var(--muted-2)]">
            {title}
          </h3>
          <span className="text-xs text-[var(--muted)]">{items.length} projects</span>
        </div>
        <div className="flex items-center gap-3 flex-wrap">
          {headerExtra}
          {paginated && (
            <div className="flex items-center gap-1.5 text-[var(--muted)]">
              <button
                type="button"
                onClick={() => setPage((p) => Math.max(0, p - 1))}
                disabled={safePage === 0}
                aria-label="Previous page"
                className="icon-btn !w-8 !h-8 disabled:opacity-35 disabled:cursor-not-allowed disabled:hover:bg-[var(--surface)] disabled:hover:border-[var(--line)]"
              >
                <HiChevronLeft className="w-4 h-4" />
              </button>
              <span className="mono text-[11px] tabular-nums min-w-[36px] text-center">
                {safePage + 1}/{totalPages}
              </span>
              <button
                type="button"
                onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
                disabled={safePage >= totalPages - 1}
                aria-label="Next page"
                className="icon-btn !w-8 !h-8 disabled:opacity-35 disabled:cursor-not-allowed disabled:hover:bg-[var(--surface)] disabled:hover:border-[var(--line)]"
              >
                <HiChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="inline-flex items-center gap-1.5 text-xs text-[var(--muted)] hover:text-[var(--text)] transition-colors"
          >
            Show all
            <HiArrowUpRight className="w-3 h-3" />
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={safePage}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25, ease }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4"
        >
          {visible.map((p, i) => <CardComp key={p.id} p={p} i={i} />)}
        </motion.div>
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 bg-black/70 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.98 }}
              transition={{ duration: 0.3, ease }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-6xl max-h-[88vh] rounded-2xl bg-[var(--bg)] border border-[var(--line-strong)] shadow-2xl flex flex-col overflow-hidden"
            >
              <div className="flex items-center justify-between gap-4 px-5 sm:px-6 py-4 border-b border-[var(--line)] bg-[var(--surface)]/60 backdrop-blur">
                <div className="min-w-0">
                  <h3 className="font-display text-base sm:text-lg font-semibold text-[var(--text)] truncate">
                    {modalTitle || title}
                  </h3>
                  <p className="text-xs text-[var(--muted)] mt-0.5">{items.length} projects</p>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="icon-btn shrink-0"
                  aria-label="Close"
                >
                  <HiXMark className="w-4 h-4" />
                </button>
              </div>
              <div className="overflow-y-auto p-4 sm:p-6">
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                  {items.map((p, i) => <CardComp key={p.id} p={p} i={i} />)}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function Projects() {
  return (
    <section id="work" className="py-12 sm:py-16 scroll-mt-20 border-t border-[var(--line)]">
      <div className="container-x">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease }}
          className="flex flex-wrap items-end justify-between gap-6 mb-10"
        >
          <div className="max-w-2xl">
            <p className="eyebrow mb-4">Selected work</p>
            <h2 className="section-title mb-4">Projects</h2>
            <p className="section-lead">
              Deployed client systems at Tagbin, shipped open-source projects, and
              from-scratch research work — spanning agentic systems, retrieval,
              fine-tuning, and foundational implementations.
            </p>
          </div>
          <a
            href="https://github.com/HarshTekwani21"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm text-[var(--muted)] hover:text-[var(--text)] transition-colors link-underline"
          >
            <VscGithub className="w-4 h-4" />
            All repositories
            <HiArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </motion.div>

        <Group
          title="Client engagements at Tagbin"
          modalTitle="All client engagements at Tagbin"
          items={client}
          CardComp={ClientCard}
        />

        <Group
          title="Applied systems"
          modalTitle="All applied systems"
          items={applied}
          CardComp={Card}
        />

        <Group
          title="Research & reproductions"
          modalTitle="All research & reproductions"
          items={research}
          CardComp={Card}
          headerExtra={
            <a
              href="https://github.com/HarshTekwani21/git-projects-new"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-[var(--muted)] hover:text-[var(--text)] transition-colors"
            >
              Collection overview
              <HiArrowUpRight className="w-3 h-3" />
            </a>
          }
        />
      </div>
    </section>
  )
}
