import './Hero.css'

export default function Hero({ onScrollToSurveys, onScrollToWaitlist }) {
  return (
    <section className="hero" id="top">
      <div className="container hero__inner">
        <div className="hero__copy">
          <span className="eyebrow">Research preview · Building in public</span>
          <h1 className="hero__headline">
            The future of tennis coaching starts here
          </h1>
          <p className="hero__sub">
            We're building an AI tennis coach that helps players understand what to
            fix, how to practice, and how to improve between lessons.
          </p>
          <div className="hero__actions">
            <button type="button" className="btn btn-primary" onClick={onScrollToSurveys}>
              Help shape the product
            </button>
            <button type="button" className="btn btn-ghost" onClick={onScrollToWaitlist}>
              Join early access
            </button>
          </div>
          <div className="hero__note">
            <span className="hero__note-dot" />
            5–7 minute survey · Players, coaches &amp; club owners welcome
          </div>
        </div>

        <div className="hero__visual" aria-hidden="true">
          <div className="hero__visual-card">
            <div className="hero__feed-label">
              <span>SWING TRACE</span>
              <span className="hero__feed-live">● LIVE ANALYSIS</span>
            </div>
            <svg className="hero__swing" viewBox="0 0 460 420" fill="none">
              <g className="hero__court-lines" stroke="rgba(237,239,243,0.14)" strokeWidth="1.5">
                <rect x="30" y="20" width="400" height="380" rx="10" />
                <line x1="30" y1="140" x2="430" y2="140" />
                <line x1="230" y1="140" x2="230" y2="400" />
              </g>

              <path
                className="hero__swing-path"
                d="M120 340 C 90 260, 130 190, 210 150 C 270 120, 330 130, 360 90"
                stroke="url(#voltGradient)"
                strokeWidth="4"
                strokeLinecap="round"
                pathLength="1"
              />
              <defs>
                <linearGradient id="voltGradient" x1="0" y1="1" x2="1" y2="0">
                  <stop offset="0%" stopColor="#4fa3c7" stopOpacity="0.15" />
                  <stop offset="60%" stopColor="#d7ff3f" stopOpacity="0.85" />
                  <stop offset="100%" stopColor="#d7ff3f" />
                </linearGradient>
              </defs>

              <circle className="hero__swing-ball" r="8" fill="#d7ff3f">
                <animateMotion
                  dur="2.6s"
                  repeatCount="indefinite"
                  path="M120 340 C 90 260, 130 190, 210 150 C 270 120, 330 130, 360 90"
                />
              </circle>
            </svg>

            <div className="hero__callout hero__callout--1">
              <span className="hero__callout-label">RACKET FACE</span>
              <span className="hero__callout-value">6° open</span>
            </div>
            <div className="hero__callout hero__callout--2">
              <span className="hero__callout-label">CONTACT POINT</span>
              <span className="hero__callout-value">On time</span>
            </div>

            <div className="hero__feed-footer">
              <div className="hero__feed-metric">
                <span className="hero__feed-metric-value">92</span>
                <span className="hero__feed-metric-label">Form score</span>
              </div>
              <div className="hero__feed-metric">
                <span className="hero__feed-metric-value">+14%</span>
                <span className="hero__feed-metric-label">vs last session</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
