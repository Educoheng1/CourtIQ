import './AboutSection.css'

export default function AboutSection() {
  return (
    <section className="section about" id="about">
      <div className="container about__inner">
        <img src="/eduardo.jpg" alt="Eduardo Cohen" className="about__photo" />
        <div className="about__text">
          <h2>About Me</h2>
          <p>Hi! I'm Eduardo Cohen.</p>
          <p>
            I played collegiate tennis in the United States and now coach players of different
            ages and skill levels.
          </p>
          <p>
            This research is part of a personal project to better understand how players learn,
            practice, and improve.
          </p>
          <p>Thank you for helping.</p>
        </div>
      </div>
    </section>
  )
}
