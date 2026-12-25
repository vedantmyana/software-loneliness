import { useEffect, useState } from 'react'
import { testimonials } from '../data/members.js'

export default function Stories() {
  const [i, setI] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % testimonials.length), 6000)
    return () => clearInterval(t)
  }, [])
  const s = testimonials[i]

  return (
    <section className="section stories" id="stories">
      <h2 className="section-title reveal">
        Real people. Real <span className="handwritten accent-word">not-anymore-lonely</span> stories.
      </h2>
      <div className="story-card reveal" key={i}>
        <div className="quote-mark" aria-hidden="true">“</div>
        <blockquote>{s.quote}</blockquote>
        <footer>
          <span className="story-name">— {s.name}</span>
          <span className="story-tag">{s.tag}</span>
        </footer>
        <div className="story-dots">
          {testimonials.map((_, d) => (
            <button
              key={d}
              className={`dot-btn ${d === i ? 'on' : ''}`}
              onClick={() => setI(d)}
              aria-label={`Story ${d + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
