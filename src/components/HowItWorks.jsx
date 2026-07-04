import './HowItWorks.css'

const steps = [
  {
    count: '1',
    title: 'Upload your video',
    body: 'Record a shot or a full session on your phone and upload it — no special equipment required.',
  },
  {
    count: '2',
    title: 'Get feedback',
    body: 'CourtIQ AI breaks down your technique and tells you exactly what to fix, in plain language.',
  },
  {
    count: '3',
    title: 'Follow your drills',
    body: 'Receive a short set of drills built around your specific weaknesses, ready for your next practice.',
  },
  {
    count: '4',
    title: 'Track improvement',
    body: 'Watch your technique and consistency trend over time, session after session.',
  },
]

export default function HowItWorks() {
  return (
    <section className="section how" id="how-it-works">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">How it works</span>
          <h2>From upload to improvement, in four rallies</h2>
        </div>

        <div className="how__rally">
          {steps.map((step, index) => (
            <div className="how__step" key={step.title}>
              <div className="how__step-head">
                <span className="how__step-count">{step.count}</span>
                <span className="how__step-of">/ 04</span>
              </div>
              <h3 className="how__step-title">{step.title}</h3>
              <p className="how__step-body">{step.body}</p>
              {index < steps.length - 1 && <span className="how__connector" aria-hidden="true" />}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
