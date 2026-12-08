import { useAnimate, useReducedMotion } from 'motion/react'
import { useEffect, useRef } from 'react'
import { About } from './components/About'
import { Contact } from './components/Contact'
import { Education } from './components/Education'
import { Experience } from './components/Experience'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Navbar } from './components/Navbar'
import { Projects } from './components/Projects'
import { Skills } from './components/Skills'
import { useLanguage } from './hooks/useLanguage'

export default function App() {
  const { lang } = useLanguage()
  const [scope, animate] = useAnimate<HTMLDivElement>()
  const reduce = useReducedMotion()
  const first = useRef(true)

  // Troca de idioma: cross-fade curto, sem remontar a página (DESIGN.md → Movimento).
  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    if (!reduce) animate(scope.current, { opacity: [0.4, 1] }, { duration: 0.2, ease: [0.23, 1, 0.32, 1] })
  }, [lang, animate, scope, reduce])

  return (
    <>
      <Navbar />
      <div ref={scope}>
        <main id="main">
          <Hero />
          <About />
          <Experience />
          <Skills />
          <Projects />
          <Education />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  )
}
