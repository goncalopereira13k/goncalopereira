import { useState, useEffect, useRef } from 'react'

const GLITCH_CHARS = '!@#$%^&*()_+-=[]{}|<>?/\\~`ABCDEFabcdef0123456789'

interface GlitchTextProps {
  children: string
  className?: string
  intensity?: 'low' | 'medium' | 'high'
}

export default function GlitchText({
  children,
  className = '',
  intensity = 'medium',
}: GlitchTextProps) {
  const [displayed, setDisplayed] = useState(children)
  const [isGlitching, setIsGlitching] = useState(false)
  const frameRef = useRef<number>(0)
  const timerRef = useRef<ReturnType<typeof setTimeout>>(undefined)

  const intervals = { low: [4000, 8000], medium: [2500, 5000], high: [1000, 3000] }
  const [minMs, maxMs] = intervals[intensity]

  useEffect(() => {
    let glitchCount = 0
    const maxGlitches = intensity === 'high' ? 8 : intensity === 'medium' ? 5 : 3

    const scramble = () => {
      glitchCount++
      if (glitchCount > maxGlitches) {
        setDisplayed(children)
        setIsGlitching(false)
        scheduleNext()
        return
      }

      setDisplayed(
        children
          .split('')
          .map((char) =>
            char !== ' ' && Math.random() > 0.5
              ? GLITCH_CHARS[Math.floor(Math.random() * GLITCH_CHARS.length)]
              : char
          )
          .join('')
      )
      frameRef.current = requestAnimationFrame(scramble)
    }

    const startGlitch = () => {
      glitchCount = 0
      setIsGlitching(true)
      frameRef.current = requestAnimationFrame(scramble)
    }

    const scheduleNext = () => {
      timerRef.current = setTimeout(startGlitch, minMs + Math.random() * (maxMs - minMs))
    }

    scheduleNext()

    return () => {
      cancelAnimationFrame(frameRef.current)
      clearTimeout(timerRef.current)
    }
  }, [children, intensity, minMs, maxMs])

  return (
    <span
      className={`inline-block ${className}`}
      style={
        isGlitching
          ? { textShadow: '2px 0 #ff0040, -2px 0 #00ffff, 0 0 8px rgba(0,255,65,0.8)' }
          : { textShadow: '0 0 8px rgba(0,255,65,0.4)' }
      }
    >
      {displayed}
    </span>
  )
}
