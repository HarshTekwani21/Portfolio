import { HiArrowUp } from 'react-icons/hi'

export default function Footer() {
  return (
    <footer className="border-t border-[var(--line)]">
      <div className="container-x py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-[13px] text-[var(--muted)]">
          © {new Date().getFullYear()} Harsh Tekwani · Faridabad / Gurugram, India
        </p>
        <p className="text-[13px] text-[var(--muted)]">
          AI / ML Engineer — agentic systems, RAG, document AI.
        </p>
        <a href="#home" className="icon-btn" aria-label="Back to top">
          <HiArrowUp className="w-4 h-4" />
        </a>
      </div>
    </footer>
  )
}
