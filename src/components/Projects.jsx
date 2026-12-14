import { motion } from 'framer-motion'
import { HiArrowUpRight } from 'react-icons/hi2'
import { VscGithub } from 'react-icons/vsc'

const projects = [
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

const ease = [0.22, 1, 0.36, 1]

export default function Projects() {
  return (
    <section id="work" className="py-20 sm:py-28 scroll-mt-20">
      <div className="container-x">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease }}
          className="flex flex-wrap items-end justify-between gap-6 mb-12"
        >
          <div className="max-w-2xl">
            <p className="eyebrow mb-4">Selected work</p>
            <h2 className="section-title mb-4">Projects</h2>
            <p className="section-lead">
              A curated sample of shipped and open-source work across agentic systems,
              retrieval, generative image, and OCR.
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

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((p, i) => (
            <motion.a
              key={p.id}
              href={p.github}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.05, ease }}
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
          ))}
        </div>
      </div>
    </section>
  )
}
