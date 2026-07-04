import './SolutionSection.css'

const pillars = [
  {
    tag: 'ANALYZE',
    title: 'AI video analysis',
    body: 'Upload a swing from your phone and get a breakdown of technique, contact point, and footwork — the kind of feedback that used to require a coach standing courtside.',
  },
  {
    tag: 'PRACTICE',
    title: 'Personalized drills',
    body: 'Drills generated from your actual weaknesses, not a generic library. Every recommendation ties back to something the AI saw in your game.',
  },
  {
    tag: 'TRACK',
    title: 'Progress tracking',
    body: 'See technique and consistency trends over weeks and months, so "am I actually improving?" has a real answer instead of a guess.',
  },
  {
    tag: 'SUPPORT',
    title: 'Coach support',
    body: 'Built to sit alongside a real coach, not replace one — surfacing what to focus on between sessions and giving coaches a head start on video review.',
  },
]

export default function SolutionSection() {
  return (
    <section className="section solution" id="solution">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">The solution</span>
          <h2>One coach in your pocket, between every lesson</h2>
          <p>
            CourtIQ AI combines video analysis, personalized drills, and
            progress tracking into a single loop players can run on their own
            — with a coach still in the picture.
          </p>
        </div>

        <div className="solution__grid">
          {pillars.map((pillar) => (
            <div className="solution__card card" key={pillar.title}>
              <span className="solution__tag">{pillar.tag}</span>
              <h3 className="solution__title">{pillar.title}</h3>
              <p className="solution__body">{pillar.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
