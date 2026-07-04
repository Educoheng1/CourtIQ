import WaitlistForm from './WaitlistForm.jsx'
import './WaitlistSection.css'

export default function WaitlistSection() {
  return (
    <section className="section waitlist" id="waitlist">
      <div className="container waitlist__inner">
        <div className="waitlist__card card">
          <span className="eyebrow">Beta waitlist</span>
          <h2>Want early access when we launch?</h2>
          <p>
            Leave your name and email and we'll reach out first — before any
            public launch.
          </p>
          <div className="waitlist__form-wrap">
            <WaitlistForm />
          </div>
        </div>
      </div>
    </section>
  )
}
