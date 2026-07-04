import { useState } from 'react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import SurveySection from './components/SurveySection.jsx'
import SurveyForm from './components/SurveyForm.jsx'
import AboutSection from './components/AboutSection.jsx'
import Footer from './components/Footer.jsx'
import AdminPanel from './components/AdminPanel.jsx'

function scrollToId(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

export default function App() {
  const [activeSurvey, setActiveSurvey] = useState(null)
  const [showAdmin, setShowAdmin] = useState(false)

  return (
    <>
      <Header onScrollToSurveys={() => scrollToId('surveys')} />
      <main>
        <Hero
          onScrollToSurveys={() => scrollToId('surveys')}
          onScrollToWaitlist={() => scrollToId('waitlist')}
        />
        <AboutSection />
        <SurveySection onSelect={setActiveSurvey} />
      </main>
      <Footer onOpenAdmin={() => setShowAdmin(true)} />

      {activeSurvey && (
        <SurveyForm surveyType={activeSurvey} onClose={() => setActiveSurvey(null)} />
      )}

      {showAdmin && <AdminPanel onClose={() => setShowAdmin(false)} />}
    </>
  )
}
