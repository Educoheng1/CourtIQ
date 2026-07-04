import './Footer.css'

export default function Footer({ onOpenAdmin }) {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div className="site-footer__brand">
          <span className="site-footer__logo">CourtIQ AI</span>
          <p>
            Built by Eduardo Cohen, former collegiate tennis player and tennis
            coach.
          </p>
        </div>

        <div className="site-footer__links">
          <a href="#how-it-works">How it works</a>
          <a href="#surveys">Survey</a>
          <a href="#waitlist">Early access</a>
          <button type="button" className="site-footer__admin" onClick={onOpenAdmin}>
            Response data
          </button>
        </div>
      </div>
      <div className="container">
        <p className="site-footer__legal">
          © {new Date().getFullYear()} CourtIQ AI. This is a research
          preview — CourtIQ AI is not yet a live product.
        </p>
      </div>
    </footer>
  )
}
