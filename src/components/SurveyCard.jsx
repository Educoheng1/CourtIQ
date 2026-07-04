import './SurveyCard.css'

export default function SurveyCard({ icon, title, body, time, onClick }) {
  return (
    <button type="button" className="survey-card" onClick={onClick}>
      <span className="survey-card__icon" aria-hidden="true">
        {icon}
      </span>
      <h3 className="survey-card__title">{title}</h3>
      <p className="survey-card__body">{body}</p>
      <div className="survey-card__footer">
        <span className="survey-card__time">{time}</span>
        <span className="survey-card__arrow" aria-hidden="true">
          →
        </span>
      </div>
    </button>
  )
}
