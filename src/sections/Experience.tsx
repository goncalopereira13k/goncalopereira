import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { experience } from '../data/content'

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

export default function Experience() {
  const [expanded, setExpanded] = useState<string | null>(null)

  return (
    <section className="py-24 px-6 sm:px-12 lg:px-24 max-w-6xl mx-auto">
      <SectionHeader id="experience" number="03" title="experience" />

      {/* git log header */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-matrix-dim/60 text-xs font-mono mb-6 flex items-center gap-2"
      >
        <span className="text-matrix-dim">$</span>
        <span>git log --oneline --all --decorate</span>
      </motion.div>

      {/* Commits */}
      <div className="space-y-2 font-mono">
        {experience.map((job, i) => (
          <motion.div
            key={job.hash}
            initial={{ opacity: 0, x: -15 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ delay: i * 0.1, duration: 0.4 }}
          >
            {/* Commit line (clickable) */}
            <button
              onClick={() => setExpanded(expanded === job.hash ? null : job.hash)}
              className="w-full text-left group"
            >
              <div className="flex items-start gap-3 py-2.5 px-4 rounded-sm border border-transparent hover:border-border-green hover:bg-matrix/5 transition-all duration-200">
                {/* Hash */}
                <span className="text-amber-500/80 text-xs shrink-0 w-16 pt-0.5">{job.hash}</span>

                {/* Branch tag */}
                {job.type && (
                  <span className="text-[10px] border border-matrix/40 text-matrix px-1.5 py-0.5 rounded-sm shrink-0 hidden sm:block">
                    {job.type}
                  </span>
                )}

                {/* Message */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-matrix text-sm">
                      {job.role}
                    </span>
                    <span className="text-matrix-dim/60 text-xs">@</span>
                    <span className="text-matrix-dim text-sm">{job.company}</span>
                  </div>
                  <div className="text-matrix-dim/50 text-xs mt-0.5">{job.date}</div>
                </div>

                {/* Expand icon */}
                <span
                  className={`text-matrix-dim/40 text-xs transition-transform duration-200 shrink-0 ${
                    expanded === job.hash ? 'rotate-90' : ''
                  }`}
                >
                  {'▶'}
                </span>
              </div>
            </button>

            {/* Expanded detail */}
            <AnimatePresence>
              {expanded === job.hash && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="overflow-hidden"
                >
                  <div className="ml-4 sm:ml-20 border-l-2 border-border-green pl-4 pb-4 pt-2 space-y-3">
                    <p className="text-matrix/80 text-sm leading-relaxed">{job.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {job.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs border border-border-green text-matrix-dim px-2 py-0.5 rounded-sm"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>

      {/* End of log */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mt-6 text-matrix-dim/40 text-xs font-mono pl-4"
      >
        (END)
      </motion.div>
    </section>
  )
}
