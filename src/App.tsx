import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Overview from './components/Overview'
import ShowcaseTabs from './components/ShowcaseTabs'
import RoleSection from './components/RoleSection'
import TechnicalDetails from './components/TechnicalDetails'
import CTASection from './components/CTASection'
import Footer from './components/Footer'
import MediaModal from './components/MediaModal'
import { useModalStore } from './components/MediaModal'

export default function App() {
  // Section entrance animations via IntersectionObserver
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('section-visible')
            entry.target.classList.remove('section-hidden')
          }
        })
      },
      { threshold: 0.08 }
    )
    document.querySelectorAll('.observe-section').forEach((el) => {
      el.classList.add('section-hidden')
      observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  const { isOpen } = useModalStore()

  return (
    <div className="relative bg-bg-base min-h-screen overflow-x-hidden">
      {/* ── Global overlays ── */}
      <div className="grain-overlay" aria-hidden="true" />
      <div className="scanlines" aria-hidden="true" />
      <div className="vignette-overlay" aria-hidden="true" />

      {/* ── Navigation ── */}
      <Navbar />

      {/* ── Main content ── */}
      <main>
        <Hero />
        <Overview />
        <ShowcaseTabs />
        <RoleSection />
        <TechnicalDetails />
        <CTASection />
      </main>

      <Footer />

      {/* ── Modal (portal) ── */}
      {isOpen && <MediaModal />}
    </div>
  )
}
