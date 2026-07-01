import { useState } from 'react'
import { motion } from 'framer-motion'
import { personalInfo } from '../data/content'

const SectionHeader = ({ id, number, title }: { id: string; number: string; title: string }) => (
  <div id={id} className="mb-12">
    <div className="text-matrix-dim/60 text-xs mb-3 tracking-widest uppercase">
      {`// section ${number}`}
    </div>
    <h2 className="text-2xl sm:text-3xl font-bold text-matrix glow-text font-mono">
      {'>'} {title}
      <span className="cursor-blink text-matrix ml-1">_</span>
    </h2>
    <div className="mt-3 h-px bg-border-green" style={{ boxShadow: '0 0 6px rgba(0,255,65,0.2)' }} />
  </div>
)

const LINKS = [
  {
    label: 'email',
    value: personalInfo.email,
    href: `mailto:${personalInfo.email}`,
    prefix: '✉',
  },
  {
    label: 'github',
    value: personalInfo.github.replace('https://', ''),
    href: personalInfo.github,
    prefix: '⬡',
  },
  {
    label: 'linkedin',
    value: personalInfo.linkedin.replace('https://', ''),
    href: personalInfo.linkedin,
    prefix: 'in',
  },
]

export default function Contact() {
  const [message, setMessage] = useState('')
  const [sent, setSent] = useState(false)

  const handleSend = () => {
    if (!message.trim()) return
    window.location.href = `mailto:${personalInfo.email}?subject=Hello from your portfolio&body=${encodeURIComponent(message)}`
    setSent(true)
    setTimeout(() => setSent(false), 3000)
  }

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
      handleSend()
    }
  }

  return (
    <section className="py-24 px-6 sm:px-12 lg:px-24 max-w-6xl mx-auto">
      <SectionHeader id="contact" number="05" title="contact" />

      <div className="grid lg:grid-cols-2 gap-12">
        {/* Terminal links panel */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          <div className="font-mono text-matrix-dim text-sm mb-8">
            <span className="text-matrix-dim">$</span>
            <span className="ml-2">contact --help</span>
          </div>

          <div className="space-y-4">
            {LINKS.map(({ label, value, href, prefix }, i) => (
              <motion.a
                key={label}
                href={href}
                target={href.startsWith('mailto') ? undefined : '_blank'}
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-4 py-3 border-b border-border-green/40 group hover:border-matrix/30 transition-all"
              >
                <span className="text-matrix-dim/50 w-5 text-center text-sm shrink-0">{prefix}</span>
                <span className="text-matrix-dim w-16 text-xs font-mono shrink-0">{label}</span>
                <span className="text-matrix-dim/70 group-hover:text-matrix text-xs font-mono transition-colors truncate">
                  {value}
                </span>
                <span className="text-matrix-dim/30 group-hover:text-matrix-dim text-xs ml-auto transition-colors">
                  ↗
                </span>
              </motion.a>
            ))}
          </div>

          {/* Availability status */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="flex items-center gap-2 pt-4"
          >
            <span
              className="w-2 h-2 rounded-full bg-matrix"
              style={{ boxShadow: '0 0 6px #00ff41', animation: 'glow-pulse 2s ease-in-out infinite' }}
            />
            <span className="text-matrix-dim text-xs font-mono">
              {personalInfo.available ? 'available for new opportunities' : 'not currently available'}
            </span>
          </motion.div>
        </motion.div>

        {/* Quick message terminal */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="bg-code-bg border border-border-green rounded-sm overflow-hidden glow-box"
        >
          {/* Terminal title bar */}
          <div className="flex items-center gap-2 px-4 py-2.5 border-b border-border-green bg-terminal/60">
            <div className="flex gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
              <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
              <div className="w-2.5 h-2.5 rounded-full bg-matrix/60" />
            </div>
            <span className="text-matrix-dim/50 text-xs font-mono ml-2">compose_message.sh</span>
          </div>

          <div className="p-4 font-mono">
            <div className="text-matrix-dim/60 text-xs mb-3">
              <span className="text-matrix-dim">$</span> echo $MESSAGE {'>'} send_to_goncalo
            </div>

            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={handleKey}
              placeholder="type your message here..."
              rows={6}
              className="w-full bg-transparent text-matrix text-sm font-mono outline-none resize-none placeholder:text-matrix-dim/30 leading-relaxed border border-border-green/40 rounded-sm p-3 focus:border-matrix/40 transition-colors caret-matrix"
            />

            <div className="flex items-center justify-between mt-3">
              <span className="text-matrix-dim/40 text-[10px] font-mono">ctrl+enter to send</span>
              <button
                onClick={handleSend}
                disabled={!message.trim()}
                className="font-mono text-xs border border-matrix text-matrix px-4 py-2 rounded-sm hover:bg-matrix hover:text-terminal transition-all disabled:opacity-30 disabled:cursor-not-allowed"
              >
                {sent ? '✓ opening mail client' : '> send_message'}
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Footer */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mt-24 pt-8 border-t border-border-green/30 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-matrix-dim/40 font-mono"
      >
        <span>built with React · TypeScript · Tailwind</span>
        <span>© {new Date().getFullYear()} Gonçalo Pereira</span>
      </motion.div>
    </section>
  )
}
