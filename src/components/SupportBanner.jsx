export default function SupportBanner() {
  return (
    <section className="section support" id="support">
      <div className="support-inner reveal">
        <div className="support-copy">
          <h2>Having a really dark week?</h2>
          <p>
            Friendship is powerful — and sometimes you also need a professional heart.
            If sadness feels too heavy, our trained listeners and partner helplines are
            free, anonymous, and awake when you are. You matter. Stay. 💛
          </p>
          <div className="support-actions">
            <a className="btn btn-primary" href="#find-friends">Talk to a listener</a>
            <a className="btn btn-outline" href="https://findahelpline.com" target="_blank" rel="noreferrer">
              Find your country’s helpline
            </a>
          </div>
        </div>
        <div className="support-art" aria-hidden="true">
          <div className="umbrella">☂️</div>
          <div className="rain-drop d1">💧</div>
          <div className="rain-drop d2">💧</div>
          <div className="rain-drop d3">💧</div>
          <div className="sun-peak">🌤️</div>
        </div>
      </div>
    </section>
  )
}
