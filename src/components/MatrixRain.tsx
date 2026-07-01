import { useEffect, useRef } from 'react'

const CHARS =
  'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン' +
  'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*<>{}[]|/\\'

interface MatrixRainProps {
  isDark: boolean
}

export default function MatrixRain({ isDark }: MatrixRainProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const isDarkRef = useRef(isDark)

  useEffect(() => {
    isDarkRef.current = isDark
  }, [isDark])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const fontSize = 14
    let cols: number
    let drops: number[]

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      cols = Math.floor(canvas.width / fontSize)
      drops = Array.from({ length: cols }, () => Math.floor(Math.random() * -50))
    }

    resize()
    window.addEventListener('resize', resize)

    let frame: number

    const draw = () => {
      const dark = isDarkRef.current
      // In light mode use a light-tinted fade so the green trail stays visible
      const fadeBg = dark ? 'rgba(10,10,10,0.05)' : 'rgba(240,253,244,0.03)'

      ctx.fillStyle = fadeBg
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      for (let i = 0; i < drops.length; i++) {
        const y = drops[i] * fontSize
        if (y < 0) { drops[i]++; continue }

        const char = CHARS[Math.floor(Math.random() * CHARS.length)]

        // Bright head — same matrix green in both modes
        ctx.fillStyle = '#ccffcc'
        ctx.font = `bold ${fontSize}px monospace`
        ctx.fillText(char, i * fontSize, y)

        // Body
        ctx.fillStyle = '#00ff41'
        ctx.font = `${fontSize}px monospace`
        ctx.fillText(
          CHARS[Math.floor(Math.random() * CHARS.length)],
          i * fontSize,
          y - fontSize
        )

        if (y > canvas.height && Math.random() > 0.975) {
          drops[i] = Math.floor(Math.random() * -30)
        }
        drops[i]++
      }

      frame = requestAnimationFrame(draw)
    }

    const startTimer = setTimeout(() => { frame = requestAnimationFrame(draw) }, 100)

    return () => {
      clearTimeout(startTimer)
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="matrix-canvas fixed inset-0 z-0 pointer-events-none"
      style={{ opacity: isDark ? 0.12 : 0.21 }}
    />
  )
}
