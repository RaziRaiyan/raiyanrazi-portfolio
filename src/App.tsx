import { lazy, Suspense } from 'react'
import Navbar from './components/Navbar'
import ThemeToggle from './components/ThemeToggle'
import Hero from './sections/Hero'

const About = lazy(() => import('./sections/About'))
const Experience = lazy(() => import('./sections/Experience'))
const Skills = lazy(() => import('./sections/Skills'))
const SystemDesign = lazy(() => import('./sections/SystemDesign'))
const DeepDives = lazy(() => import('./sections/DeepDives'))
const Achievements = lazy(() => import('./sections/Achievements'))
const Education = lazy(() => import('./sections/Education'))
const Footer = lazy(() => import('./sections/Footer'))

function SectionFallback() {
  return <div className="py-24 flex justify-center"><div className="w-6 h-6 rounded-full border-2 border-accent/30 border-t-accent animate-spin" /></div>
}

export default function App() {
  return (
    <div className="min-h-screen bg-base text-[rgb(var(--color-text))]">
      <Navbar />

      <main id="main-content">
        <Hero />
        <Suspense fallback={<SectionFallback />}>
          <About />
        </Suspense>
        <Suspense fallback={<SectionFallback />}>
          <Experience />
        </Suspense>
        <Suspense fallback={<SectionFallback />}>
          <Skills />
        </Suspense>
        <Suspense fallback={<SectionFallback />}>
          <SystemDesign />
        </Suspense>
        <Suspense fallback={<SectionFallback />}>
          <DeepDives />
        </Suspense>
        <Suspense fallback={<SectionFallback />}>
          <Achievements />
        </Suspense>
        <Suspense fallback={<SectionFallback />}>
          <Education />
        </Suspense>
      </main>

      <Suspense fallback={null}>
        <Footer />
      </Suspense>

      {/* Floating bottom-left theme selector */}
      <ThemeToggle />
    </div>
  )
}
