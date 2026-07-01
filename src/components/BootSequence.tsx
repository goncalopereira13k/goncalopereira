import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const BOOT_LINES = [
  { delay: 0, text: '[    0.000000] Initializing portfolio kernel v3.14.159...' },
  { delay: 250, text: '[    0.023451] Loading personal database... OK' },
  { delay: 500, text: '[    0.087234] Mounting /home/goncalo/projects ... done' },
  { delay: 750, text: '[    0.134512] Starting React v19.0.0 framework... OK' },
  { delay: 950, text: '[    0.234789] TypeScript compiler: ready' },
  { delay: 1150, text: '[    0.356123] Loading experience records: 3 entries found' },
  { delay: 1350, text: '[    0.478901] Configuring neural-net interface... connected' },
  { delay: 1550, text: '[    0.523456] Rendering engine: online' },
  { delay: 1750, text: '[    0.601234] All systems nominal' },
  { delay: 2000, text: '' },
  { delay: 2100, text: '╔══════════════════════════════════════╗' },
  { delay: 2150, text: '║    Welcome to Gonçalo Pereira\'s       ║' },
  { delay: 2200, text: '║    personal terminal  v1.0.0          ║' },
  { delay: 2250, text: '╚══════════════════════════════════════╝' },
]

interface BootSequenceProps {
  onComplete: () => void
}

export default function BootSequence({ onComplete }: BootSequenceProps) {
  const [visibleLines, setVisibleLines] = useState<string[]>([])
  const [progress, setProgress] = useState(0)
  const [done, setDone] = useState(false)
  const [exiting, setExiting] = useState(false)

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = []

    BOOT_LINES.forEach(({ delay, text }, i) => {
      timers.push(
        setTimeout(() => {
          setVisibleLines((prev) => [...prev, text])
          setProgress(Math.floor(((i + 1) / BOOT_LINES.length) * 100))
        }, delay)
      )
    })

    // Progress bar completes shortly after last line
    timers.push(
      setTimeout(() => {
        setProgress(100)
        setDone(true)
      }, 2700)
    )

    // Fade out after a short pause on complete
    timers.push(
      setTimeout(() => {
        setExiting(true)
      }, 3300)
    )

    timers.push(
      setTimeout(() => {
        onComplete()
      }, 3800)
    )

    return () => timers.forEach(clearTimeout)
  }, [onComplete])

  return (
    <AnimatePresence>
      {!exiting && (
        <motion.div
          key="boot"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 bg-terminal z-50 flex flex-col justify-center items-start p-8 sm:p-16 font-mono"
        >
          <div className="w-full max-w-2xl">
            {/* Lines */}
            <div className="space-y-0.5 mb-8">
              {visibleLines.map((line, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.15 }}
                  className={`text-xs sm:text-sm leading-relaxed ${
                    line.startsWith('[') ? 'text-matrix-dim' : 'text-matrix'
                  } ${line.startsWith('╔') || line.startsWith('║') || line.startsWith('╚') ? 'text-matrix glow-text' : ''}`}
                >
                  {line || <>&nbsp;</>}
                </motion.div>
              ))}
              {!done && (
                <span className="text-matrix cursor-blink text-sm">_</span>
              )}
            </div>

            {/* Progress bar */}
            {progress > 0 && (
              <div className="mt-4">
                <div className="flex justify-between text-xs text-matrix-dim mb-1">
                  <span>Loading portfolio...</span>
                  <span>{progress}%</span>
                </div>
                <div className="h-px bg-border-green w-full rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-matrix"
                    initial={{ width: '0%' }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.3, ease: 'easeOut' }}
                    style={{ boxShadow: '0 0 8px rgba(0,255,65,0.6)' }}
                  />
                </div>
              </div>
            )}

            {done && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mt-6 text-matrix-dim text-xs"
              >
                Press any key or wait...
              </motion.div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
