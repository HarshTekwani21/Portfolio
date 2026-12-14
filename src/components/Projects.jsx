import { motion } from 'framer-motion'
import { HiArrowUpRight } from 'react-icons/hi2'
import { VscGithub } from 'react-icons/vsc'

const featured = {
  id: 'image-moderation',
  title: 'AI Image Moderation Pipeline',
  summary: 'A production-grade moderation system blending ML and deterministic policy.',
  desc: 'FastAPI with async worker queues, Google Vision and Gemini checks, FAISS duplicate detection, a rule engine, and a human review workflow — designed to scale moderation decisions with auditable trails.',
  tags: ['FastAPI', 'Gemini', 'Google Vision', 'FAISS', 'Python'],
  status: 'Shipped',
  github: 'https://github.com/HarshTekwani21/Image_Moderation',
}

const applied = [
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

function Featured({ p }) {
  const onMove = useGlowTrack()
  return (
    <motion.a
      href={p.github}
      target="_blank"
      rel="noreferrer"
      onMouseMove={onMove}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, ease }}
      className="bento-card group soft-grad-bg mb-10"
    >
      <div className="bento-card-inner p-7 sm:p-10 grid md:grid-cols-[1.4fr_1fr] gap-8 items-center">
        <div>
          <div className="flex items-center gap-2 mb-5">
            <span className={`${statusChip(p.status)} !text-[11px]`}>{p.status}</span>
            <span className="chip-accent !text-[11px]">Featured</span>
          </div>
          <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight leading-tight mb-3 text-[var(--text)]">
            {p.title}
          </h3>
          <p className="text-[var(--muted-2)] text-base leading-relaxed mb-4 max-w-xl">
            {p.summary}
          </p>
          <p className="text-[14px] text-[var(--muted)] leading-relaxed max-w-xl mb-6">
            {p.desc}
          </p>
          <div className="flex flex-wrap gap-1.5 mb-6">
            {p.tags.map((t) => (
              <span key={t} className="chip">{t}</span>
            ))}
          </div>
          <span className="inline-flex items-center gap-2 text-sm text-[var(--text)] group-hover:text-[var(--accent-text)] transition-colors">
            <VscGithub className="w-4 h-4" />
            View on GitHub
            <HiArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </div>

        {/* Visual accent */}
        <div className="relative rounded-xl border border-[var(--line)] bg-[var(--bg)]/60 p-6 h-full min-h-[200px] overflow-hidden">
          <div className="absolute inset-0 dot-grid-bg opacity-70" aria-hidden />
          <div className="relative grid grid-cols-2 gap-3 h-full content-center">
            {[
              { k: 'async queues', v: 'FastAPI + workers' },
              { k: 'duplicate detect', v: 'FAISS' },
              { k: 'vision checks', v: 'Google Vision' },
              { k: 'policy LLM', v: 'Gemini' },
            ].map((x) => (
              <div
                key={x.k}
                className="rounded-lg border border-[var(--line)] bg-[var(--surface)]/80 backdrop-blur p-3"
              >
                <p className="text-[10px] uppercase tracking-[0.12em] text-[var(--muted)]">{x.k}</p>
                <p className="text-[13px] text-[var(--text)] mt-1 leading-snug">{x.v}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.a>
  )
}

export default function Projects() {
  return (
    <section id="work" className="py-20 sm:py-28 scroll-mt-20 border-t border-[var(--line)]">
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
              A sample of shipped systems and open research — spanning agentic systems,
              retrieval, fine-tuning, and paper reproductions.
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

        <Featured p={featured} />

        <div className="mb-12">
          <div className="flex items-baseline justify-between gap-4 mb-5">
            <div className="flex items-baseline gap-3">
              <h3 className="font-display text-sm font-semibold uppercase tracking-[0.14em] text-[var(--muted-2)]">
                Applied systems
              </h3>
              <span className="text-xs text-[var(--muted)]">{applied.length} projects</span>
            </div>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            {applied.map((p, i) => <Card key={p.id} p={p} i={i} />)}
          </div>
        </div>

        <div>
          <div className="flex flex-wrap items-baseline justify-between gap-4 mb-5">
            <div className="flex items-baseline gap-3">
              <h3 className="font-display text-sm font-semibold uppercase tracking-[0.14em] text-[var(--muted-2)]">
                Research & reproductions
              </h3>
              <span className="text-xs text-[var(--muted)]">{research.length} projects</span>
            </div>
            <a
              href="https://github.com/HarshTekwani21/git-projects-new"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm text-[var(--muted)] hover:text-[var(--text)] transition-colors link-underline"
            >
              Collection overview
              <HiArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            {research.map((p, i) => <Card key={p.id} p={p} i={i} />)}
          </div>
        </div>
      </div>
    </section>
  )
}
