import { motion } from 'framer-motion'
import GlitchText from '../components/GlitchText'
import TypeWriter from '../components/TypeWriter'
import { personalInfo } from '../data/content'

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-start justify-center px-6 sm:px-12 lg:px-24 pt-20"
    >
      {/* Terminal prompt line */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.4 }}
        className="text-matrix-dim text-sm mb-8 flex items-center gap-2"
      >
        <span className="text-matrix-dim">gonçalo@portfolio</span>
        <span className="text-matrix-dim/50">:</span>
        <span className="text-matrix-dim/60">~</span>
        <span className="text-matrix-dim/50">$</span>
        <span className="text-matrix ml-1">whoami</span>
      </motion.div>

      {/* Main code-object block */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.6 }}
        className="font-mono text-base sm:text-lg lg:text-2xl leading-loose max-w-2xl"
      >
        <div>
          <span className="text-purple-400/80">const </span>
          <span className="text-matrix glow-text font-bold">developer</span>
          <span className="text-matrix-dim"> = {'{'}</span>
        </div>

        <div className="ml-4 sm:ml-8">
          <div>
            <span className="text-matrix-dim">name</span>
            <span className="text-matrix-dim">: </span>
            <GlitchText className="text-amber-400 font-medium" intensity="low">
              {`"${personalInfo.name}"`}
            </GlitchText>
            <span className="text-matrix-dim">,</span>
          </div>

          <div>
            <span className="text-matrix-dim">role</span>
            <span className="text-matrix-dim">: </span>
            <span className="text-amber-400">"</span>
            <TypeWriter
              sequences={personalInfo.taglines}
              className="text-amber-400"
              speed={60}
            />
            <span className="text-amber-400">"</span>
            <span className="text-matrix-dim">,</span>
          </div>

          <div>
            <span className="text-matrix-dim">location</span>
            <span className="text-matrix-dim">: </span>
            <span className="text-amber-400">{`"${personalInfo.location}"`}</span>
            <span className="text-matrix-dim">,</span>
          </div>

          <div>
            <span className="text-matrix-dim">available</span>
            <span className="text-matrix-dim">: </span>
            <span className="text-matrix-bright">{personalInfo.available ? 'true' : 'false'}</span>
          </div>
        </div>

        <div>
          <span className="text-matrix-dim">{'}'}</span>
          <span className="cursor-blink text-matrix ml-1">▌</span>
        </div>
      </motion.div>

      {/* CTA buttons */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.4 }}
        className="mt-12 flex flex-wrap gap-4"
      >
        <button
          onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
          className="font-mono text-sm border border-matrix text-matrix px-5 py-2.5 rounded-sm hover:bg-matrix hover:text-terminal transition-all duration-200 glow-border"
        >
          {'>'} view projects
        </button>
        <button
          onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
          className="font-mono text-sm border border-border-green text-matrix-dim px-5 py-2.5 rounded-sm hover:border-matrix hover:text-matrix transition-all duration-200"
        >
          {'>'} get in touch
        </button>
      </motion.div>

      {/* Keyboard shortcut hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.4 }}
        className="mt-8 text-matrix-dim/50 text-xs font-mono"
      >
        press{' '}
        <kbd className="border border-border-green px-1.5 py-0.5 rounded-sm text-matrix-dim">
          ctrl+K
        </kbd>{' '}
        to open command palette
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.4 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-matrix-dim/40 text-xs flex flex-col items-center gap-1"
      >
        <span className="text-[10px] uppercase tracking-widest">scroll</span>
        <motion.span
          animate={{ y: [0, 4, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="text-matrix-dim/40"
        >
          ↓
        </motion.span>
      </motion.div>
    </section>
  )
}
