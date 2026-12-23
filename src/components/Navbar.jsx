import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiMenu, HiX, HiSun, HiMoon } from 'react-icons/hi'
import { HiArrowUpRight } from 'react-icons/hi2'

const links = [
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Publications', href: '#publications' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar({ light, setLight }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8)
      const ids = links.map(l => l.href.slice(1)).reverse()
      let found = ''
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= 180) {
          found = id
          break
        }
      }
      setActive(found)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[color-mix(in_srgb,var(--bg)_90%,transparent)] backdrop-blur-xl border-b border-[var(--line)] shadow-[0_8px_30px_rgba(0,0,0,0.18)]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <nav className="container-x flex items-center justify-between h-[64px]">
        <a href="#home" className="font-display text-base font-semibold tracking-tight text-[var(--text)]">
          Harsh Tekwani
        </a>

        <div className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`px-3 py-1.5 rounded-md text-sm transition-colors ${
                active === l.href.slice(1)
                  ? 'text-[var(--text)] bg-[var(--surface)]'
                  : 'text-[var(--muted)] hover:text-[var(--text)]'
              }`}
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setLight(!light)}
            className="icon-btn"
            aria-label="Toggle theme"
          >
            {light ? <HiMoon className="w-4 h-4" /> : <HiSun className="w-4 h-4" />}
          </button>

          <a
            href="/cv.pdf"
            target="_blank"
            className="hidden md:inline-flex btn-primary !py-1.5 !px-3.5 !text-[13px]"
          >
            Resume
            <HiArrowUpRight className="w-3.5 h-3.5" />
          </a>

          <button
            onClick={() => setOpen(!open)}
            className="md:hidden icon-btn"
            aria-label="Menu"
          >
            {open ? <HiX className="w-4 h-4" /> : <HiMenu className="w-4 h-4" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden overflow-hidden bg-[var(--bg)] border-b border-[var(--line)]"
          >
            <div className="container-x py-4 flex flex-col">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="py-3 border-b border-[var(--line)] last:border-0 text-[15px] text-[var(--text)]"
                >
                  {l.label}
                </a>
              ))}
              <a href="/cv.pdf" target="_blank" className="btn-primary justify-center mt-4">
                Resume <HiArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
