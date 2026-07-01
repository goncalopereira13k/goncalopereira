import { useState, useEffect, useCallback } from 'react'
import { Command } from 'cmdk'
import { motion, AnimatePresence } from 'framer-motion'
import { personalInfo } from '../data/content'

interface Cmd {
  id: string
  label: string
  prefix: string
  section: 'Navigate' | 'Links'
  target?: string
  action?: () => void
}

const buildCommands = (): Cmd[] => [
  { id: 'home', label: 'home', prefix: '~', section: 'Navigate', target: 'hero' },
  { id: 'about', label: 'about', prefix: '//', section: 'Navigate', target: 'about' },
  { id: 'skills', label: 'skills', prefix: '{}', section: 'Navigate', target: 'skills' },
  { id: 'experience', label: 'experience', prefix: 'git', section: 'Navigate', target: 'experience' },
  { id: 'projects', label: 'projects', prefix: '◈', section: 'Navigate', target: 'projects' },
  { id: 'contact', label: 'contact', prefix: '@', section: 'Navigate', target: 'contact' },
  {
    id: 'github',
    label: 'github',
    prefix: '⬡',
    section: 'Links',
    action: () => window.open(personalInfo.github, '_blank', 'noopener,noreferrer'),
  },
  {
    id: 'linkedin',
    label: 'linkedin',
    prefix: 'in',
    section: 'Links',
    action: () => window.open(personalInfo.linkedin, '_blank', 'noopener,noreferrer'),
  },
  {
    id: 'email',
    label: 'email',
    prefix: '✉',
    section: 'Links',
    action: () => (window.location.href = `mailto:${personalInfo.email}`),
  },
]

export default function CommandPalette() {
  const [open, setOpen] = useState(false)
  const commands = buildCommands()

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setOpen((v) => !v)
      }
      if (e.key === 'Escape') {
        setOpen(false)
      }
    }
    document.addEventListener('keydown', down)
    return () => document.removeEventListener('keydown', down)
  }, [])

  const run = useCallback((cmd: Cmd) => {
    setOpen(false)
    if (cmd.target) {
      setTimeout(() => {
        document.getElementById(cmd.target!)?.scrollIntoView({ behavior: 'smooth' })
      }, 50)
    } else {
      cmd.action?.()
    }
  }, [])

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            key="palette-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-0 z-50 flex items-start justify-center pt-[18vh] px-4"
            onClick={() => setOpen(false)}
          >
            <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />

            <motion.div
              initial={{ scale: 0.96, opacity: 0, y: -10 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.96, opacity: 0, y: -10 }}
              transition={{ duration: 0.15 }}
              className="relative w-full max-w-md bg-code-bg border border-border-green rounded-sm glow-border overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <Command className="font-mono text-matrix" loop>
                {/* Input */}
                <div className="flex items-center gap-2 px-4 py-3 border-b border-border-green">
                  <span className="text-matrix-dim text-sm select-none">$</span>
                  <Command.Input
                    placeholder="type a command..."
                    autoFocus
                    className="flex-1 bg-transparent text-matrix text-sm outline-none placeholder:text-matrix-dim/50 caret-matrix"
                  />
                </div>

                {/* Results */}
                <Command.List className="max-h-72 overflow-y-auto p-2">
                  <Command.Empty className="text-matrix-dim text-xs text-center py-6">
                    command not found
                  </Command.Empty>

                  {(['Navigate', 'Links'] as const).map((section) => (
                    <Command.Group key={section} heading={section}>
                      <div className="text-matrix-dim/60 text-[10px] uppercase tracking-widest px-2 py-1.5">
                        {section}
                      </div>
                      {commands
                        .filter((c) => c.section === section)
                        .map((cmd) => (
                          <Command.Item
                            key={cmd.id}
                            value={cmd.id}
                            onSelect={() => run(cmd)}
                            className="flex items-center gap-3 text-sm px-3 py-2 rounded-sm cursor-pointer text-matrix-dim data-selected:bg-matrix/10 data-selected:text-matrix transition-colors outline-none"
                          >
                            <span className="text-matrix-dim/60 text-xs w-6 text-center select-none shrink-0">
                              {cmd.prefix}
                            </span>
                            {cmd.label}
                          </Command.Item>
                        ))}
                    </Command.Group>
                  ))}
                </Command.List>

                {/* Footer */}
                <div className="border-t border-border-green px-4 py-2 flex gap-4 text-[10px] text-matrix-dim/50">
                  <span>↑↓ navigate</span>
                  <span>↵ select</span>
                  <span>esc close</span>
                </div>
              </Command>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
