import { motion } from 'framer-motion'
import { projects, personalInfo } from '../data/content'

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

export default function Projects() {
  return (
    <section className="py-24 px-6 sm:px-12 lg:px-24 max-w-6xl mx-auto">
      <SectionHeader id="projects" number="04" title="projects" />

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {projects.map((project, i) => (
          <motion.div
            key={project.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ delay: i * 0.1, duration: 0.4 }}
            className="group bg-code-bg border border-border-green rounded-sm p-5 flex flex-col gap-4 hover:border-matrix/40 transition-all duration-300 cursor-default"
            style={{ boxShadow: '0 0 0 rgba(0,255,65,0)' }}
            whileHover={{ boxShadow: '0 0 20px rgba(0,255,65,0.07)' }}
          >
            {/* Repo header */}
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <span className="text-matrix-dim/60 shrink-0">◈</span>
                <span className="text-matrix text-sm font-mono font-medium truncate group-hover:glow-text transition-all">
                  {project.name}
                </span>
              </div>
              <div className="flex gap-1 shrink-0">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-matrix-dim/50 hover:text-matrix text-xs border border-border-green hover:border-matrix/40 px-2 py-0.5 rounded-sm transition-all font-mono"
                  onClick={(e) => e.stopPropagation()}
                >
                  src
                </a>
                {project.demo && project.demo !== '#' && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-matrix-dim/50 hover:text-matrix text-xs border border-border-green hover:border-matrix/40 px-2 py-0.5 rounded-sm transition-all font-mono"
                    onClick={(e) => e.stopPropagation()}
                  >
                    live ↗
                  </a>
                )}
              </div>
            </div>

            {/* Description */}
            <p className="text-matrix-dim/80 text-xs leading-relaxed font-mono flex-1">
              {project.description}
            </p>

            {/* Footer */}
            <div className="flex items-center justify-between pt-2 border-t border-border-green/50">
              <div className="flex items-center gap-1.5">
                <span
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ background: project.languageColor }}
                />
                <span className="text-xs text-matrix-dim/70 font-mono">{project.language}</span>
              </div>
              <div className="flex items-center gap-1 text-xs text-matrix-dim/50 font-mono">
                <span>★</span>
                <span>{project.stars}</span>
              </div>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-1.5 -mt-1">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-[10px] text-matrix-dim/60 border border-border-green/60 px-1.5 py-0.5 rounded-sm font-mono"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mt-8 text-center"
      >
        <a
          href={personalInfo.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block font-mono text-sm text-matrix-dim hover:text-matrix border border-border-green hover:border-matrix/40 px-5 py-2.5 rounded-sm transition-all"
        >
          {'>'} view all on github ↗
        </a>
      </motion.div>
    </section>
  )
}
