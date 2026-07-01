import { motion } from 'framer-motion'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { vscDarkPlus, vs } from 'react-syntax-highlighter/dist/esm/styles/prism'
import { skills } from '../data/content'
import { useTheme } from '../context/ThemeContext'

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

const skillsJson = JSON.stringify(skills, null, 2)

const TAG_COLORS: Record<string, string> = {
  TypeScript: '#3178c6',
  JavaScript: '#f1e05a',
  Python: '#3572a5',
  Java: '#b07219',
  Go: '#00add8',
  SQL: '#e38c00',
  React: '#61dafb',
  'React Native': '#61dafb',
  Quarkus: '#4695eb',
  FastAPI: '#009688',
  LangChain: '#39ff14',
  'Tailwind CSS': '#38bdf8',
  Vitest: '#6e9f18',
  Jest: '#c21325',
  Docker: '#2496ed',
  PostgreSQL: '#336791',
  pgvector: '#336791',
  Redis: '#dc382d',
  Git: '#f05032',
  Bun: '#fbf0df',
  Ollama: '#ffffff',
  Rust: '#dea584',
}

function Tag({ name }: { name: string }) {
  const color = TAG_COLORS[name] ?? '#008f11'
  return (
    <span
      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm text-xs font-mono border"
      style={{ borderColor: `${color}40`, color }}
    >
      <span className="w-1.5 h-1.5 rounded-full" style={{ background: color }} />
      {name}
    </span>
  )
}

export default function Skills() {
  const { resolved } = useTheme()
  const syntaxTheme = resolved === 'dark' ? vscDarkPlus : vs

  return (
    <section className="py-24 px-6 sm:px-12 lg:px-24 max-w-6xl mx-auto">
      <SectionHeader id="skills" number="02" title="skills" />

      <div className="grid lg:grid-cols-2 gap-10 items-start">
        {/* JSON syntax highlighted skills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-matrix-dim/60 text-xs mb-2 font-mono">skills.json</div>
          <div
            className="rounded-sm border border-border-green overflow-hidden text-sm"
            style={{ boxShadow: '0 0 20px rgba(0,255,65,0.06)' }}
          >
            <SyntaxHighlighter
              language="json"
              style={syntaxTheme}
              customStyle={{
                margin: 0,
                background: resolved === 'dark' ? '#0d1117' : '#f0fdf4',
                fontSize: '0.8rem',
                lineHeight: '1.6',
                padding: '1.25rem',
                fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
              }}
              showLineNumbers
              lineNumberStyle={{ color: resolved === 'dark' ? '#1a3a1a' : '#86efac', minWidth: '2rem' }}
            >
              {skillsJson}
            </SyntaxHighlighter>
          </div>
        </motion.div>

        {/* Visual tag cloud */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="space-y-8"
        >
          {(
            [
              { label: 'languages', items: skills.languages },
              { label: 'frameworks', items: skills.frameworks },
              { label: 'tools', items: skills.tools },
              { label: 'learning', items: skills.currently_learning },
            ] as const
          ).map(({ label, items }, gi) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, x: 15 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * gi }}
            >
              <div className="text-matrix-dim/60 text-xs mb-3 font-mono">
                <span className="text-matrix-dim">{`>`}</span> {label}
              </div>
              <div className="flex flex-wrap gap-2">
                {items.map((name) => (
                  <Tag key={name} name={name} />
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
