import SurveyCard from './SurveyCard.jsx'
import './SurveySection.css'

const paths = [
  {
    key: 'player',
    icon: '🎾',
    title: "I'm a Tennis Player",
    body: 'Tell us how you train, what frustrates you, and what would actually help you improve between lessons.',
    time: '~5 min',
  },
  {
    key: 'coach',
    icon: '🎯',
    title: "I'm a Tennis Coach",
    body: 'Share what eats up your time and where AI could realistically help you coach more students, better.',
    time: '~5 min',
  },
  {
    key: 'club',
    icon: '🏟️',
    title: 'I Run a Club or Academy',
    body: 'Help us understand your operation, from player tracking to what would make this worth adopting.',
    time: '~4 min',
  },
]

export default function SurveySection({ onSelect }) {
  return (
    <section className="section surveys" id="surveys">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Research survey</span>
          <h2>Help shape the product before we build it</h2>
          <p>
            Pick the path that matches you. Every response goes directly into
            product decisions — this isn't a form that disappears into a
            drawer.
          </p>
        </div>

        <div className="surveys__grid">
          {paths.map((path) => (
            <SurveyCard
              key={path.key}
              icon={path.icon}
              title={path.title}
              body={path.body}
              time={path.time}
              onClick={() => onSelect(path.key)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
