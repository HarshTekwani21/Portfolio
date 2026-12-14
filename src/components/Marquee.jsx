const items = [
  'Agentic Systems', 'LLM Finetuning', 'RAG Pipelines', 'Text-to-SQL',
  'OCR', 'Computer Vision', 'Diffusion Models', 'FastAPI', 'LangChain',
]

export default function Marquee() {
  const row = (ariaHidden) => (
    <div className="flex shrink-0 items-center" aria-hidden={ariaHidden}>
      {items.map((item) => (
        <span key={item} className="flex items-center">
          <span className="text-sm font-medium px-6 whitespace-nowrap text-[var(--muted)]">
            {item}
          </span>
          <span className="w-1 h-1 rounded-full bg-[var(--muted)] opacity-40" />
        </span>
      ))}
    </div>
  )

  return (
    <div className="border-y border-[var(--line)] py-5 overflow-hidden select-none bg-[var(--surface)]/30">
      <div className="marquee-track">
        {row(false)}
        {row(true)}
      </div>
    </div>
  )
}
