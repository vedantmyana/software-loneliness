const steps = [
  {
    icon: '🌤️',
    title: 'Say how you feel',
    text: 'Broken heart? New in town? Just quiet days? Tell us your situation — no judgment, only people who get it.',
  },
  {
    icon: '🧭',
    title: 'Pick your friendship style',
    text: 'Online-only pen-pals, nearby buddies you can actually meet, or both. Your pace, your comfort zone.',
  },
  {
    icon: '💬',
    title: 'Match & break the ice',
    text: 'We pair you with someone whose mood and interests fit yours, with openers so the first hello is easy.',
  },
  {
    icon: '🫂',
    title: 'Grow from stranger to person',
    text: 'Daily check-ins, voice nights, or coffee nearby. Loneliness quietly turns into a best friendship.',
  },
]

export default function HowItWorks() {
  return (
    <section className="section how" id="how">
      <h2 className="section-title reveal">
        From <span className="strike">alone</span>{' '}
        <span className="handwritten accent-word">accompanied</span> in 4 steps
      </h2>
      <p className="section-sub reveal">Built by people who felt lonely too — we designed every step for the shyest among us.</p>
      <div className="steps">
        {steps.map((s, i) => (
          <article key={i} className="step-card reveal" style={{ transitionDelay: `${i * 120}ms` }}>
            <div className="step-num">{i + 1}</div>
            <div className="step-icon" aria-hidden="true">{s.icon}</div>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
            {i < steps.length - 1 && <span className="step-arrow" aria-hidden="true">→</span>}
          </article>
        ))}
      </div>
    </section>
  )
}
