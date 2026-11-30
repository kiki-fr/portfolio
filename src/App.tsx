import { MotionConfig } from 'framer-motion'
import { Cursor } from './components/Cursor'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Portal } from './components/Portal'
import { Rails } from './components/Rails'
import { usePointerVars } from './hooks/usePointerVars'
import { LangProvider } from './i18n'
import { Career } from './sections/Career'
import { Contact } from './sections/Contact'
import { Hero } from './sections/Hero'
import { Intro } from './sections/Intro'
import { Work } from './sections/Work'

/**
 * Architecture: ENTRY (language portal) → COVER (hero) → POINT OF VIEW (intro)
 * → 01 WORK (visual portfolio) → 02 CAREER (interactive timeline) → 03 CONTACT
 */
export default function App() {
  usePointerVars()

  return (
    <LangProvider>
      {/* reducedMotion="user" makes every framer-motion animation honour the OS setting. */}
      <MotionConfig reducedMotion="user">
        <Portal />
        <Cursor />
        <Header />
        <Rails />
        <main id="main">
          <Hero />
          <Intro />
          <Work />
          <Career />
          <Contact />
        </main>
        <Footer />
      </MotionConfig>
    </LangProvider>
  )
}
