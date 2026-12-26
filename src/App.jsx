import { useCallback, useEffect, useState } from 'react'
import { useLenis } from './hooks/useLenis'
import Preloader from './components/Preloader'
import CustomCursor from './components/CustomCursor'
import WebGLScene from './components/WebGLScene'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Projects from './components/Projects'
import ProjectDrawer from './components/ProjectDrawer'
import About from './components/About'
import Experience from './components/Experience'
import Stack from './components/Stack'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  const [preloaderDone, setPreloaderDone] = useState(false)
  const [selectedProject, setSelectedProject] = useState(null)
  const [isLight, setIsLight] = useState(() => {
    try {
      return localStorage.getItem('srikiran-theme') === 'light'
    } catch {
      return false
    }
  })

  const { scrollTo } = useLenis(!preloaderDone || Boolean(selectedProject))

  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle('light', isLight)
    root.classList.toggle('dark', !isLight)
    try {
      localStorage.setItem('srikiran-theme', isLight ? 'light' : 'dark')
    } catch {
      // ignore storage errors
    }
  }, [isLight])

  const handlePreloaderComplete = useCallback(() => {
    setPreloaderDone(true)
  }, [])

  return (
    <div className="relative min-h-screen overflow-x-clip">
      <WebGLScene isLight={isLight} />
      <div className="grain-overlay" aria-hidden="true" />
      <CustomCursor isLight={isLight} />

      {!preloaderDone && <Preloader onComplete={handlePreloaderComplete} />}

      <Navbar
        scrollTo={scrollTo}
        isLight={isLight}
        onToggleTheme={() => setIsLight((v) => !v)}
      />

      <main className="relative z-10">
        <Hero ready={preloaderDone} scrollTo={scrollTo} />
        <Projects onSelectProject={setSelectedProject} />
        <About />
        <Experience />
        <Stack />
        <Contact />
      </main>

      <Footer scrollTo={scrollTo} />

      <ProjectDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  )
}
