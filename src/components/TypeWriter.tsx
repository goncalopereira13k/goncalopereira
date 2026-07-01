import { TypeAnimation } from 'react-type-animation'

interface TypeWriterProps {
  sequences: string[]
  className?: string
  speed?: number
  wrapper?: 'span' | 'div' | 'p' | 'h1' | 'h2' | 'h3'
  repeat?: number
  deletionSpeed?: number
}

export default function TypeWriter({
  sequences,
  className = '',
  speed = 50,
  wrapper = 'span',
  repeat = Infinity,
  deletionSpeed = 30,
}: TypeWriterProps) {
  const seq = sequences.flatMap((s) => [s, 1200])

  return (
    <TypeAnimation
      sequence={seq}
      wrapper={wrapper}
      speed={speed as Parameters<typeof TypeAnimation>[0]['speed']}
      deletionSpeed={deletionSpeed as Parameters<typeof TypeAnimation>[0]['deletionSpeed']}
      repeat={repeat}
      className={className}
    />
  )
}
