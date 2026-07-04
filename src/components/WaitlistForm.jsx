import { useState } from 'react'
import { saveResponse } from '../utils/storage.js'
import './WaitlistForm.css'

export default function WaitlistForm() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    const nextErrors = {}
    if (!name.trim()) nextErrors.name = 'Enter your name'
    if (!email.trim()) {
      nextErrors.email = 'Enter your email'
    } else if (!/^\S+@\S+\.\S+$/.test(email)) {
      nextErrors.email = 'Enter a valid email'
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    setSubmitting(true)
    try {
      await saveResponse('waitlist', { name, email })
      setSubmitted(true)
      setName('')
      setEmail('')
    } catch (err) {
      setErrors({ form: err.message || 'Something went wrong. Please try again.' })
    } finally {
      setSubmitting(false)
    }
  }

  if (submitted) {
    return (
      <div className="waitlist-form waitlist-form--done">
        <span>🎾</span>
        <p>You're on the list — we'll reach out as beta access opens up.</p>
      </div>
    )
  }

  return (
    <form className="waitlist-form" onSubmit={handleSubmit} noValidate>
      <div className="waitlist-form__row">
        <div className="waitlist-form__field">
          <input
            type="text"
            placeholder="Full name"
            value={name}
            onChange={(e) => {
              setName(e.target.value)
              setErrors((prev) => ({ ...prev, name: undefined }))
            }}
          />
          {errors.name && <span className="waitlist-form__error">{errors.name}</span>}
        </div>
        <div className="waitlist-form__field">
          <input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value)
              setErrors((prev) => ({ ...prev, email: undefined }))
            }}
          />
          {errors.email && <span className="waitlist-form__error">{errors.email}</span>}
        </div>
        <button type="submit" className="btn btn-primary waitlist-form__submit" disabled={submitting}>
          {submitting ? 'Joining…' : 'Get early access'}
        </button>
      </div>
      {errors.form && <span className="waitlist-form__error">{errors.form}</span>}
    </form>
  )
}
