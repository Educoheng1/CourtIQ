import { useMemo, useState } from 'react'
import { surveyMeta } from '../data/surveySchemas.js'
import { saveResponse } from '../utils/storage.js'
import './SurveyForm.css'

function isFieldVisible(field, values) {
  if (!field.condition) return true
  const { field: dependsOn, equals, in: inList } = field.condition
  const currentValue = values[dependsOn]
  if (equals !== undefined) return currentValue === equals
  if (inList) return inList.includes(currentValue)
  return true
}

function validate(fields, values) {
  const errors = {}
  fields.forEach((field) => {
    if (!isFieldVisible(field, values)) return
    if (!field.required) return

    const value = values[field.id]
    const isEmpty =
      value === undefined ||
      value === '' ||
      value === null ||
      (Array.isArray(value) && value.length === 0)

    if (isEmpty) {
      errors[field.id] = 'This field is required'
    }
  })
  return errors
}

function Field({ field, value, error, onChange }) {
  const inputId = `field-${field.id}`

  const handleCheckboxGroupChange = (option) => {
    const current = Array.isArray(value) ? value : []
    const next = current.includes(option)
      ? current.filter((item) => item !== option)
      : [...current, option]
    onChange(field.id, next)
  }

  return (
    <div className={`field field--${field.type} ${error ? 'field--error' : ''}`}>
      <label className="field__label" htmlFor={inputId}>
        {field.label}
        {field.required && <span className="field__required"> *</span>}
      </label>
      {field.hint && <span className="field__hint">{field.hint}</span>}

      {field.type === 'text' || field.type === 'email' ? (
        <input
          id={inputId}
          type={field.type}
          value={value || ''}
          placeholder={field.placeholder}
          onChange={(e) => onChange(field.id, e.target.value)}
        />
      ) : null}

      {field.type === 'number' ? (
        <input
          id={inputId}
          type="number"
          min={field.min}
          max={field.max}
          value={value ?? ''}
          onChange={(e) => onChange(field.id, e.target.value)}
        />
      ) : null}

      {field.type === 'textarea' ? (
        <textarea
          id={inputId}
          rows={3}
          value={value || ''}
          placeholder={field.placeholder}
          onChange={(e) => onChange(field.id, e.target.value)}
        />
      ) : null}

      {field.type === 'select' ? (
        <select id={inputId} value={value || ''} onChange={(e) => onChange(field.id, e.target.value)}>
          <option value="" disabled>
            Select an option
          </option>
          {field.options.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      ) : null}

      {field.type === 'radio' ? (
        <div className="field__options" role="radiogroup" aria-labelledby={inputId}>
          {field.options.map((opt) => (
            <button
              type="button"
              key={opt}
              className={`field__chip ${value === opt ? 'field__chip--active' : ''}`}
              onClick={() => onChange(field.id, opt)}
            >
              {opt}
            </button>
          ))}
        </div>
      ) : null}

      {field.type === 'checkbox-group' ? (
        <div className="field__options">
          {field.options.map((opt) => (
            <button
              type="button"
              key={opt}
              className={`field__chip ${(value || []).includes(opt) ? 'field__chip--active' : ''}`}
              onClick={() => handleCheckboxGroupChange(opt)}
            >
              {opt}
            </button>
          ))}
        </div>
      ) : null}

      {field.type === 'scale' ? (
        <div className="field__scale">
          <div className="field__scale-row">
            {Array.from({ length: field.max - field.min + 1 }, (_, i) => field.min + i).map((num) => (
              <button
                type="button"
                key={num}
                className={`field__scale-btn ${value === num ? 'field__scale-btn--active' : ''}`}
                onClick={() => onChange(field.id, num)}
              >
                {num}
              </button>
            ))}
          </div>
          <div className="field__scale-labels">
            <span>{field.lowLabel}</span>
            <span>{field.highLabel}</span>
          </div>
        </div>
      ) : null}

      {error && <span className="field__error">{error}</span>}
    </div>
  )
}

export default function SurveyForm({ surveyType, onClose, onSubmitted }) {
  const meta = surveyMeta[surveyType]
  const fields = meta.fields
  const [values, setValues] = useState({})
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState(null)

  const visibleFields = useMemo(
    () => fields.filter((field) => isFieldVisible(field, values)),
    [fields, values]
  )

  const handleChange = (id, value) => {
    setValues((prev) => ({ ...prev, [id]: value }))
    setErrors((prev) => (prev[id] ? { ...prev, [id]: undefined } : prev))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const validationErrors = validate(fields, values)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      const firstErrorField = document.getElementById(`field-${Object.keys(validationErrors)[0]}`)
      firstErrorField?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      return
    }

    setSubmitError(null)
    setSubmitting(true)
    try {
      await saveResponse(surveyType, values)
      setSubmitted(true)
      onSubmitted?.(surveyType)
    } catch (err) {
      setSubmitError(err.message || 'Something went wrong. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="survey-form-overlay" role="dialog" aria-modal="true">
      <div className="survey-form">
        <button type="button" className="survey-form__close" onClick={onClose} aria-label="Close survey">
          ✕
        </button>

        {submitted ? (
          <div className="survey-form__thanks">
            <span className="survey-form__thanks-icon">🎾</span>
            <h2>Thanks — that's genuinely useful.</h2>
            <p>
              Your response has been recorded. We read every single one of
              these while designing CourtIQ AI.
            </p>
            <button type="button" className="btn btn-primary" onClick={onClose}>
              Back to the site
            </button>
          </div>
        ) : (
          <>
            <div className="survey-form__head">
              <span className="eyebrow">{meta.title}</span>
              <h2>{meta.subtitle}</h2>
            </div>

            <form onSubmit={handleSubmit} noValidate>
              {visibleFields.map((field) => (
                <Field
                  key={field.id}
                  field={field}
                  value={values[field.id]}
                  error={errors[field.id]}
                  onChange={handleChange}
                />
              ))}

              <div className="survey-form__actions">
                {submitError && <span className="field__error">{submitError}</span>}
                <button type="submit" className="btn btn-primary" disabled={submitting}>
                  {submitting ? 'Submitting…' : 'Submit response'}
                </button>
                <span className="survey-form__privacy">
                  Used for product research only. Never sold or shared.
                </span>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  )
}
