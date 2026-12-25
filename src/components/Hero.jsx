import { useEffect, useState } from 'react'

const ROTATING = [
  'an online best friend',
  'someone nearby',
  'a party plus-one',
  'a 2am listener',
  'your people',
]

export default function Hero() {
  const [idx, setIdx] = useState(0)
  const [count, setCount] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % ROTATING.length), 2600)
    return () => clearInterval(t)
  }, [])

  useEffect(() => {
    // Animated member counter
    let raf
    const start = performance.now()
    const target = 48213
    const tick = (now) => {
      const p = Math.min((now - start) / 1800, 1)
      setCount(Math.floor(target * (1 - Math.pow(1 - p, 3))))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  return (
    <section className="hero" id="top">
      <div className="hero-inner">
        <div className="hero-copy">
          <span className="badge-pill reveal">
            🌍 A community where being alone is never your story
          </span>
          <h1 className="reveal">
            You came to the right place.
            <br />
            Here, loneliness becomes{' '}
            <span className="handwritten swap-wrap">
              <span key={idx} className="swap-word">
                {ROTATING[idx]}
              </span>
            </span>
          </h1>
          <p className="hero-sub reveal">
            Whether you need someone to text at midnight, a friend who lives ten
            minutes away, or a plus-one for the next party — real people who
            understand exactly how you feel are one hello away.
          </p>
          <div className="hero-cta reveal">
            <a href="#find-friends" className="btn btn-primary btn-lg">
              Find your person 💞
            </a>
            <a href="#how" className="btn btn-outline btn-lg">
              See how it works
            </a>
          </div>
          <div className="hero-stats reveal">
            <div className="stat">
              <strong>{count.toLocaleString()}</strong>
              <span>members who werent lonely here first</span>
            </div>
            <div className="stat-divider" />
            <div className="stat">
              <strong>190+</strong>
              <span>cities with friends nearby</span>
            </div>
            <div className="stat-divider" />
            <div className="stat">
              <strong>1</strong>
              <span>rule: no one gets left out</span>
            </div>
          </div>
        </div>

        <div className="hero-visual reveal">
          {/* Signature element: two chat bubbles that "hug" into a heart */}
          <div className="hug-scene" aria-hidden="true">
            <div className="chat-bubble bubble-a">
              <span>hey… anyone up? 😔</span>
            </div>
            <div className="chat-bubble bubble-b">
              <span>me. always. 💛</span>
            </div>
            <div className="heart-burst">💗</div>
            <svg viewBox="0 0 100 100" className="hero-heart-svg">
              <defs>
                <linearGradient id="hg" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#ff6b9d" />
                  <stop offset="1" stopColor="#ffa94d" />
                </linearGradient>
              </defs>
              <path
                className="draw-heart"
                fill="url(#hg)"
                d="M50 88 C20 65 8 48 12 32 C16 16 34 10 44 20 L50 26 L56 20 C66 10 84 16 88 32 C92 48 80 65 50 88 Z"
              />
            </svg>
            <div className="orbit orbit-1">🎧</div>
            <div className="orbit orbit-2">☕</div>
            <div className="orbit orbit-3">🎮</div>
            <div className="orbit orbit-4">🌙</div>
            <div className="orbit orbit-5">⚽</div>
            <div className="orbit orbit-6">📚</div>
          </div>
        </div>
      </div>
    </section>
  )
}
