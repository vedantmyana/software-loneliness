export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <span className="logo-text">
            🫶 Not<span className="logo-accent">Lonely</span>
          </span>
          <p>No one should be alone. Everyone deserves at least one person.</p>
        </div>
        <div className="footer-cols">
          <div>
            <h4>Community</h4>
            <a href="#find-friends">Find friends</a>
            <a href="#stories">Stories</a>
            <a href="#how">How it works</a>
          </div>
          <div>
            <h4>Safety</h4>
            <a href="#support">Mental health support</a>
            <a href="#support">Report bad vibes</a>
            <a href="#support">Meet-up safety tips</a>
          </div>
          <div>
            <h4>Company</h4>
            <a href="#top">About us</a>
            <a href="#top">Careers</a>
            <a href="#top">Contact</a>
          </div>
        </div>
      </div>
      <p className="footer-line">© {new Date().getFullYear()} NotLonely — made with 💛 by people who were once lonely too.</p>
    </footer>
  )
}
