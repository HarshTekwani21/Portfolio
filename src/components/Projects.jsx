import { motion } from 'framer-motion'
import { HiArrowUpRight } from 'react-icons/hi2'
import { VscGithub } from 'react-icons/vsc'

const applied = [
  {
    id: 'ai-art-nano',
    title: 'AI ART Nano',
    desc: 'Kids-friendly 3-word art generator — CSV-constrained word selection, an LLM-crafted sentence, and Gemini image generation served through FastAPI with a single-file UI.',
    tags: ['FastAPI', 'Gemini', 'LLM', 'Python'],
    github: 'https://github.com/HarshTekwani21/ai-art-nano',
  },
  {
    id: 'image-moderation',
    title: 'AI Image Moderation Pipeline',
    desc: 'Production-oriented moderation system with FastAPI, async worker queues, Google Vision + Gemini checks, FAISS duplicate detection, a deterministic rule engine, and a human review workflow.',
    tags: ['FastAPI', 'Gemini', 'Google Vision', 'FAISS'],
    github: 'https://github.com/HarshTekwani21/Image_Moderation',
  },
  {
    id: 'taskbotix',
    title: 'TaskBotIX — Multi-Agent System',
    desc: 'Create and manage document-grounded AI agents with Groq and Ollama — multi-user authentication, per-user agent workspaces, and a FastAPI backend.',
    tags: ['AI Agents', 'FastAPI', 'Ollama', 'LangChain'],
    github: 'https://github.com/HarshTekwani21/TaskBotIX',
  },
  {
    id: 'web-file-chatbot',
    title: 'Web & File Chatbot',
    desc: 'Chatbot that answers queries grounded in both live web content and uploaded documents — merging web scraping with file-based RAG for sourced, context-aware replies.',
    tags: ['RAG', 'FastAPI', 'LangChain', 'Python'],
    github: 'https://github.com/HarshTekwani21/Web_and_File_Chatbot',
  },
  {
    id: 'chatbot-voice-rag',
    title: 'Voice RAG Chatbot',
    desc: 'Voice-driven retrieval chatbot — speech-to-text input, document retrieval, and text-to-speech replies for hands-free conversations over your own knowledge base.',
    tags: ['Voice', 'RAG', 'STT / TTS', 'Python'],
    github: 'https://github.com/HarshTekwani21/Chatbot_Voice_Rag',
  },
  {
    id: 'ocr-service',
    title: 'OCR Microservice',
    desc: 'High-performance OCR service extracting text from images and PDFs with multi-language support — a clean REST API with structured JSON output, Docker-ready.',
    tags: ['OCR', 'FastAPI', 'PDF', 'Docker'],
    github: 'https://github.com/HarshTekwani21/Ocr_Service',
  },
  {
    id: 'diffusor-imageart',
    title: 'Diffusor ImageArt Generation',
    desc: 'Text-to-image studio powered by FLUX 9B and Google Nano Banana via Hugging Face Diffusers — prompt-to-artwork generation and intelligent image editing on CUDA.',
    tags: ['Diffusion', 'FLUX', 'PyTorch', 'HuggingFace'],
    github: 'https://github.com/HarshTekwani21/Diffusor_ImageArt_Genration',
  },
  {
    id: 'excel-chatbot',
    title: 'Excel Chatbot',
    desc: 'Ask Excel sheets questions in plain English — an LLM translates natural queries into pandas operations to surface instant insights from spreadsheets.',
    tags: ['Excel', 'Pandas', 'LLM', 'Python'],
    github: 'https://github.com/HarshTekwani21/Excel_Based_Chatbot',
  },
  {
    id: 'doc-chatbot-groq',
    title: 'Document ChatBot — Groq × Ollama',
    desc: 'Document Q&A chatbot combining Groq hosted inference with local Ollama models — fast cloud LLMs for heavy lifts, private on-device models for sensitive context.',
    tags: ['Groq', 'Ollama', 'RAG', 'LangChain'],
    github: 'https://github.com/HarshTekwani21/Document-ChatBot-using-Groq-and-Ollama',
  },
]

const research = [
  {
    id: 'reverseforge',
    title: 'ReverseForge',
    desc: 'Binary analysis and crackme reversing workbench — PE/ELF parsing, entropy and strings analysis, a custom VM crackme solver, and .pyc inspection, built with stdlib Python.',
    tags: ['Reverse Engineering', 'Binary', 'Security', 'Python'],
    github: 'https://github.com/HarshTekwani21/reverseforge',
  },
  {
    id: 'agentforge',
    title: 'AgentForge',
    desc: 'Multi-agent task system with Planner, Researcher, Executor, and Reviewer roles — sandboxed tools and an offline rule-based backend for deterministic agent loops.',
    tags: ['Multi-Agent', 'Agents', 'Python'],
    github: 'https://github.com/HarshTekwani21/agentforge',
  },
  {
    id: 'tinylm',
    title: 'TinyLM',
    desc: 'Train a small character-level GPT language model from scratch in PyTorch on CPU — full training loop, perplexity evaluation, and checkpoint-based generation.',
    tags: ['PyTorch', 'GPT', 'Training', 'From Scratch'],
    github: 'https://github.com/HarshTekwani21/tinylm',
  },
  {
    id: 'lora-forge',
    title: 'LoRA Forge',
    desc: 'Hand-rolled parameter-efficient fine-tuning (LoRA) of a tiny GPT in PyTorch — base-vs-tuned evaluation and mergeable adapters.',
    tags: ['LoRA', 'Finetuning', 'PyTorch'],
    github: 'https://github.com/HarshTekwani21/lora-forge',
  },
  {
    id: 'lora-reproduction',
    title: 'LoRA — Paper Reproduction',
    desc: 'Reproduction of LoRA (arXiv:2106.09685) with an original NumPy implementation — rank sweep compared against full fine-tuning.',
    tags: ['Paper', 'NumPy', 'LoRA', 'Research'],
    github: 'https://github.com/HarshTekwani21/lora-reproduction',
  },
  {
    id: 'react-reproduction',
    title: 'ReAct — Paper Reproduction',
    desc: 'Reproduction of ReAct (arXiv:2210.03629) — the original Thought-Action-Observation agent loop with calculator and doc-search tools.',
    tags: ['Paper', 'ReAct', 'Agents', 'Research'],
    github: 'https://github.com/HarshTekwani21/react-reproduction',
  },
  {
    id: 'attention-reproduction',
    title: 'Attention Is All You Need — Reproduction',
    desc: 'Reproduction of the Transformer paper (arXiv:1706.03762) — scaled dot-product and multi-head attention implemented from scratch in NumPy.',
    tags: ['Paper', 'Transformers', 'NumPy', 'Research'],
    github: 'https://github.com/HarshTekwani21/attention-reproduction',
  },
]

const ease = [0.22, 1, 0.36, 1]

function Card({ p, i }) {
  return (
    <motion.a
      href={p.github}
      target="_blank"
      rel="noreferrer"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: Math.min(i, 5) * 0.05, ease }}
      className="tile group flex flex-col p-6 h-full"
    >
      <div className="flex items-start justify-between mb-5">
        <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[var(--line)] bg-[var(--surface-2)] text-[var(--muted-2)] group-hover:text-[var(--text)] group-hover:border-[var(--line-strong)] transition-colors">
          <VscGithub className="w-4 h-4" />
        </span>
        <HiArrowUpRight className="w-4 h-4 text-[var(--muted)] transition-all duration-300 group-hover:text-[var(--accent-text)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </div>

      <h3 className="font-display text-lg font-semibold tracking-tight leading-snug mb-2 text-[var(--text)]">
        {p.title}
      </h3>
      <p className="text-[14px] text-[var(--muted)] leading-relaxed mb-5 grow">{p.desc}</p>

      <div className="flex flex-wrap gap-1.5">
        {p.tags.map((t) => (
          <span key={t} className="chip">{t}</span>
        ))}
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
          className="flex flex-wrap items-end justify-between gap-6 mb-14"
        >
          <div className="max-w-2xl">
            <p className="eyebrow mb-4">Selected work</p>
            <h2 className="section-title mb-4">Projects</h2>
            <p className="section-lead">
              A sample of shipped applications and open research — spanning agentic
              systems, retrieval, fine-tuning, and paper reproductions.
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

        {/* Applied systems */}
        <div className="mb-16">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, ease }}
            className="flex items-baseline justify-between gap-4 mb-6"
          >
            <div className="flex items-baseline gap-3">
              <h3 className="font-display text-sm font-semibold uppercase tracking-[0.14em] text-[var(--muted-2)]">
                Applied systems
              </h3>
              <span className="text-xs text-[var(--muted)]">{applied.length} projects</span>
            </div>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {applied.map((p, i) => <Card key={p.id} p={p} i={i} />)}
          </div>
        </div>

        {/* Research & reproductions */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, ease }}
            className="flex flex-wrap items-baseline justify-between gap-4 mb-6"
          >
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
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {research.map((p, i) => <Card key={p.id} p={p} i={i} />)}
          </div>
        </div>
      </div>
    </section>
  )
}
