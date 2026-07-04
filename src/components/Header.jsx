import './Header.css'

export default function Header({ onScrollToSurveys }) {
  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <a href="#top" className="site-header__logo">
          <span className="site-header__mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="20" height="20">
              <circle cx="12" cy="12" r="9.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
              <path
                d="M3 12c3-2.4 6-2.4 9 0s6 2.4 9 0M12 2.5c-2.4 3-2.4 6 0 9s2.4 6 0 9"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.3"
              />
            </svg>
          </span>
          CourtIQ <span>AI</span>
        </a>
        <nav className="site-header__nav" aria-label="Primary">
          <a href="#surveys">Survey</a>
          <a href="#about">About</a>
        </nav>
        <button type="button" className="btn btn-primary site-header__cta" onClick={onScrollToSurveys}>
          Take the survey
        </button>
      </div>
    </header>
  )
}
