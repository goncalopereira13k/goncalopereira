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

export default function About() {
  const lines = [
    `/**`,
    ` * @author   ${personalInfo.name}`,
    ` * @location ${personalInfo.location}`,
    ` * @status   ${personalInfo.available ? 'open to opportunities' : 'not available'}`,
    ` *`,
    ...personalInfo.bio.map((line) => (line === '' ? ' *' : ` * ${line}`)),
    ` */`,
  ]

  return (
    <section className="py-24 px-6 sm:px-12 lg:px-24 max-w-6xl mx-auto">
      <SectionHeader id="about" number="01" title="about" />

      <div className="grid lg:grid-cols-2 gap-12 items-start">
        {/* Code comment bio */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="bg-code-bg border border-border-green rounded-sm p-5 sm:p-6 glow-box font-mono text-sm leading-relaxed overflow-x-auto"
        >
          {lines.map((line, i) => {
            let color = 'text-matrix-dim'
            if (line.startsWith(' * @')) color = 'text-matrix-bright'
            else if (line === ' *' || line === '/**' || line === ' */') color = 'text-matrix-dim/60'
            else if (line.startsWith(' *')) color = 'text-matrix/80'

            return (
              <div key={i} className={`${color} whitespace-pre`}>
                {line || ' '}
              </div>
            )
          })}
        </motion.div>

        {/* Stats / quick info */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="space-y-6"
        >
          {[
            { label: 'focus', value: 'Full-Stack Development' },
            { label: 'stack', value: 'React · Node.js · TypeScript' },
            { label: 'approach', value: 'Clean code. Thoughtful UX.' },
            { label: 'interests', value: 'Systems · DevTools · Open Source' },
            { label: 'currently', value: 'Learning Rust' },
          ].map(({ label, value }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + i * 0.08 }}
              className="flex items-start gap-4 font-mono text-sm border-b border-border-green/40 pb-4"
            >
              <span className="text-matrix-dim/60 shrink-0 w-24 text-right">{label}:</span>
              <span className="text-matrix">{value}</span>
            </motion.div>
          ))}

          {/* Social links */}
          <div className="flex gap-3 pt-2">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs border border-border-green text-matrix-dim hover:text-matrix hover:border-matrix px-3 py-1.5 rounded-sm transition-all"
            >
              GitHub ↗
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs border border-border-green text-matrix-dim hover:text-matrix hover:border-matrix px-3 py-1.5 rounded-sm transition-all"
            >
              LinkedIn ↗
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
