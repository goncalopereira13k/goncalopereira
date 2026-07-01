import { useState, useEffect } from 'react'
import { useTheme, type ThemeMode } from '../context/ThemeContext'

const NAV_ITEMS = [
  { label: 'about', id: 'about' },
  { label: 'skills', id: 'skills' },
  { label: 'experience', id: 'experience' },
  { label: 'projects', id: 'projects' },
  { label: 'contact', id: 'contact' },
]

const THEME_OPTIONS: { value: ThemeMode; icon: string; title: string }[] = [
  { value: 'dark', icon: '●', title: 'Dark' },
  { value: 'light', icon: '○', title: 'Light' },
  { value: 'system', icon: '◐', title: 'System' },
]

const scrollTo = (id: string) =>
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { mode, setMode } = useTheme()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-terminal/95 backdrop-blur-sm border-b border-border-green'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' })}
          className="text-matrix text-sm font-mono flex items-center gap-1 hover:glow-text transition-all group"
        >
          <span className="text-matrix-dim group-hover:text-matrix transition-colors">{'>'}</span>
          <span className="glow-text">portfolio</span>
          <span className="cursor-blink text-matrix">_</span>
        </button>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-1">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className="text-matrix-dim hover:text-matrix text-sm px-3 py-1.5 rounded-sm transition-colors hover:bg-matrix/5 font-mono"
            >
              {item.label}
            </button>
          ))}

          {/* Separator */}
          <div className="w-px h-4 bg-border-green mx-2" />

          {/* Theme toggle */}
          <div className="flex items-center border border-border-green rounded-sm overflow-hidden">
            {THEME_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                onClick={() => setMode(opt.value)}
                title={opt.title}
                className={`px-2.5 py-1 text-xs font-mono transition-all ${
                  mode === opt.value
                    ? 'bg-matrix text-terminal'
                    : 'text-matrix-dim hover:text-matrix hover:bg-matrix/10'
                }`}
              >
                {opt.icon}
              </button>
            ))}
          </div>

          {/* ⌘K hint */}
          <div className="ml-1 flex items-center text-xs text-matrix-dim/50 border border-border-green rounded-sm px-2 py-1">
            <kbd>⌘K</kbd>
          </div>
        </div>

        {/* Mobile right side */}
        <div className="md:hidden flex items-center gap-3">
          {/* Mobile theme toggle (compact) */}
          <div className="flex items-center border border-border-green rounded-sm overflow-hidden">
            {THEME_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                onClick={() => setMode(opt.value)}
                title={opt.title}
                className={`px-2 py-1 text-xs font-mono transition-all ${
                  mode === opt.value
                    ? 'bg-matrix text-terminal'
                    : 'text-matrix-dim hover:text-matrix'
                }`}
              >
                {opt.icon}
              </button>
            ))}
          </div>

          {/* Hamburger */}
          <button
            className="text-matrix-dim hover:text-matrix p-1 transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <div className="space-y-1.5">
              <span className={`block h-px w-5 bg-current transition-all duration-200 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
              <span className={`block h-px w-5 bg-current transition-all duration-200 ${menuOpen ? 'opacity-0' : ''}`} />
              <span className={`block h-px w-5 bg-current transition-all duration-200 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-terminal/98 border-b border-border-green px-6 pb-4">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => { scrollTo(item.id); setMenuOpen(false) }}
              className="block w-full text-left text-matrix-dim hover:text-matrix text-sm py-2.5 font-mono border-b border-border-green/40 last:border-0 transition-colors"
            >
              <span className="text-matrix-dim mr-2">$</span>
              {item.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  )
}
