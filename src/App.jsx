import { useEffect, useRef, useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import HowItWorks from './components/HowItWorks.jsx'
import FriendFinder from './components/FriendFinder.jsx'
import Stories from './components/Stories.jsx'
import SupportBanner from './components/SupportBanner.jsx'
import Footer from './components/Footer.jsx'
import FloatingHearts from './components/FloatingHearts.jsx'

// Reveal-on-scroll hook
export function useReveal() {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('revealed')
            io.unobserve(e.target)
          }
        })
      },
      { threshold: 0.12 },
    )
    el.querySelectorAll('.reveal').forEach((n) => io.observe(n))
    return () => io.disconnect()
  }, [])
  return ref
}

export default function App() {
  const revealRef = useReveal()
  const [finderLocation, setFinderLocation] = useState(null)

  return (
    <div className="app">
      <FloatingHearts />
      <Navbar onFindFriends={() => {
        document.getElementById('find-friends')?.scrollIntoView({ behavior: 'smooth' })
      }} />
      <main ref={revealRef}>
        <Hero />
        <HowItWorks />
        <FriendFinder onLocationChange={setFinderLocation} location={finderLocation} />
        <Stories />
        <SupportBanner />
      </main>
      <Footer />
    </div>
  )
}
