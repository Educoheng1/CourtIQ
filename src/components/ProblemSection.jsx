import './ProblemSection.css'

const stats = [
  {
    value: '$75+',
    label: 'Average cost of a single private lesson in the US',
  },
  {
    value: '1 in 10',
    label: 'Sessions where a player gets real technique feedback on video',
  },
  {
    value: '6–13 days',
    label: 'Typical gap between lessons, with no structured feedback loop',
  },
]

export default function ProblemSection() {
  return (
    <section className="section problem">
      <div className="container problem__grid">
        <div className="problem__lead">
          <span className="eyebrow">The problem</span>
          <h2>
            Most players practice without knowing what they're doing wrong.
          </h2>
          <p>
            Lessons are expensive, feedback is limited to an hour a week, and
            players spend the rest of their time reinforcing the same
            mistakes. Coaches see it constantly: a student comes back seven
            days later having practiced the wrong thing, confidently.
          </p>
          <p>
            Video tools exist, but they show you what happened — not what to
            actually change, or what to do about it before your next session.
          </p>
        </div>

        <div className="problem__stats">
          {stats.map((stat) => (
            <div className="problem__stat card" key={stat.label}>
              <span className="problem__stat-value">{stat.value}</span>
              <span className="problem__stat-label">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
