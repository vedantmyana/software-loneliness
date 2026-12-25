import { useEffect, useState } from 'react'

export default function Navbar({ onFindFriends }) {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <a className="logo" href="#top" aria-label="NotLonely home">
        <span className="logo-heart" aria-hidden="true">🫶</span>
        <span className="logo-text">
          Not<span className="logo-accent">Lonely</span>
        </span>
      </a>
      <nav className="nav-links">
        <a href="#how">How it works</a>
        <a href="#find-friends">Find friends</a>
        <a href="#stories">Stories</a>
        <a href="#support">Support</a>
      </nav>
      <div className="nav-actions">
        <button className="btn btn-ghost">Log in</button>
        <button className="btn btn-primary" onClick={onFindFriends}>
          Join free <span className="btn-spark" aria-hidden="true">✨</span>
        </button>
      </div>
    </header>
  )
}
