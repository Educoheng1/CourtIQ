import { useState } from 'react'
import { getResponses, getCounts, clearResponses } from '../utils/storage.js'
import { downloadCsv } from '../utils/csvExport.js'
import './AdminPanel.css'

const LABELS = {
  player: 'Player responses',
  coach: 'Coach responses',
  club: 'Club & academy responses',
  waitlist: 'Waitlist signups',
}

export default function AdminPanel({ onClose }) {
  const [adminKey, setAdminKey] = useState('')
  const [authedKey, setAuthedKey] = useState(null)
  const [counts, setCounts] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [busyType, setBusyType] = useState(null)

  const handleUnlock = async (e) => {
    e.preventDefault()
    setError(null)
    setLoading(true)
    try {
      const data = await getCounts(adminKey)
      setCounts(data)
      setAuthedKey(adminKey)
    } catch (err) {
      setError(err.message || 'Invalid admin key')
    } finally {
      setLoading(false)
    }
  }

  const refreshCounts = async () => {
    try {
      const data = await getCounts(authedKey)
      setCounts(data)
    } catch (err) {
      setError(err.message || 'Failed to refresh counts')
    }
  }

  const handleExport = async (type) => {
    setBusyType(type)
    setError(null)
    try {
      const rows = await getResponses(type, authedKey)
      if (!rows.length) return
      downloadCsv(`courtiq-${type}-responses.csv`, rows)
    } catch (err) {
      setError(err.message || 'Failed to export')
    } finally {
      setBusyType(null)
    }
  }

  const handleClear = async (type) => {
    if (!window.confirm(`Clear all stored ${LABELS[type].toLowerCase()}? This cannot be undone.`)) return
    setBusyType(type)
    setError(null)
    try {
      await clearResponses(type, authedKey)
      await refreshCounts()
    } catch (err) {
      setError(err.message || 'Failed to clear')
    } finally {
      setBusyType(null)
    }
  }

  return (
    <div className="admin-overlay" role="dialog" aria-modal="true">
      <div className="admin-panel">
        <button type="button" className="admin-panel__close" onClick={onClose} aria-label="Close">
          ✕
        </button>
        <span className="eyebrow">Research data</span>
        <h2>Response data</h2>

        {!authedKey ? (
          <>
            <p className="admin-panel__note">
              Enter the admin key (set as the <code>ADMIN_KEY</code> environment
              variable on the server) to view and export collected responses.
            </p>
            <form className="admin-panel__unlock" onSubmit={handleUnlock}>
              <input
                type="password"
                value={adminKey}
                onChange={(e) => setAdminKey(e.target.value)}
                placeholder="Admin key"
                autoFocus
              />
              <button type="submit" className="btn btn-primary" disabled={loading || !adminKey}>
                {loading ? 'Checking…' : 'Unlock'}
              </button>
            </form>
            {error && <p className="admin-panel__error">{error}</p>}
          </>
        ) : (
          <>
            <p className="admin-panel__note">
              Responses are stored in your Postgres database on Render.
              Export CSVs any time — clearing a dataset here permanently
              deletes it from the database.
            </p>
            {error && <p className="admin-panel__error">{error}</p>}
            <div className="admin-panel__list">
              {Object.keys(LABELS).map((type) => (
                <div className="admin-panel__row" key={type}>
                  <div>
                    <span className="admin-panel__row-label">{LABELS[type]}</span>
                    <span className="admin-panel__row-count">{counts?.[type] ?? '—'}</span>
                  </div>
                  <div className="admin-panel__row-actions">
                    <button
                      type="button"
                      className="btn btn-ghost admin-panel__btn"
                      onClick={() => handleExport(type)}
                      disabled={busyType === type || !counts?.[type]}
                    >
                      {busyType === type ? 'Working…' : 'Export CSV'}
                    </button>
                    <button
                      type="button"
                      className="admin-panel__clear"
                      onClick={() => handleClear(type)}
                      disabled={busyType === type || !counts?.[type]}
                    >
                      Clear
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  )
}
