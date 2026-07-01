import { useState } from 'react'
import { ThemeProvider, useTheme } from './context/ThemeContext'
import BootSequence from './components/BootSequence'
import MatrixRain from './components/MatrixRain'
import Navbar from './components/Navbar'
import CommandPalette from './components/CommandPalette'
import Hero from './sections/Hero'
import About from './sections/About'
import Skills from './sections/Skills'
import Experience from './sections/Experience'
import Projects from './sections/Projects'
import Contact from './sections/Contact'

function Site() {
  const { resolved } = useTheme()

  return (
    <div className="min-h-screen bg-terminal font-mono relative">
      {/* Scanline */}
      <div
        className="pointer-events-none fixed left-0 right-0 h-48 z-[999]"
        style={{
          background: 'linear-gradient(transparent, rgba(0,255,65,0.012), transparent)',
          animation: 'scanline 8s linear infinite',
        }}
      />
      <MatrixRain isDark={resolved === 'dark'} />
      <CommandPalette />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>
    </div>
  )
}

export default function App() {
  const [booted, setBooted] = useState(
    () => sessionStorage.getItem('booted') === 'true'
  )

  return (
    <ThemeProvider>
      {!booted ? (
        <BootSequence
          onComplete={() => {
            sessionStorage.setItem('booted', 'true')
            setBooted(true)
          }}
        />
      ) : (
        <Site />
      )}
    </ThemeProvider>
  )
}
