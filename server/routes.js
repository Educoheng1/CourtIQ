import { Router } from 'express'
import { pool } from './db.js'

const router = Router()

const SURVEY_TABLES = {
  player: 'player_responses',
  coach: 'coach_responses',
  club: 'club_responses',
}

// Protects read/export/delete routes. Submitting a survey (POST) stays
// public since real visitors need to do that; viewing or exporting all
// collected responses requires the admin key set in the ADMIN_KEY env var.
function requireAdmin(req, res, next) {
  if (!process.env.ADMIN_KEY) {
    return res.status(500).json({ error: 'ADMIN_KEY is not configured on the server' })
  }
  const provided = req.headers['x-admin-key']
  if (provided !== process.env.ADMIN_KEY) {
    return res.status(401).json({ error: 'Invalid admin key' })
  }
  next()
}

// --- Submit a survey response (public) ---
router.post('/responses/:type', async (req, res) => {
  const table = SURVEY_TABLES[req.params.type]
  if (!table) {
    return res.status(400).json({ error: 'Unknown survey type' })
  }
  try {
    const result = await pool.query(
      `INSERT INTO ${table} (data) VALUES ($1) RETURNING id, submitted_at, data`,
      [req.body]
    )
    res.status(201).json(result.rows[0])
  } catch (err) {
    console.error('Failed to save survey response', err)
    res.status(500).json({ error: 'Failed to save response' })
  }
})

// --- Join the waitlist (public) ---
router.post('/waitlist', async (req, res) => {
  const { name, email } = req.body || {}
  if (!name || !email) {
    return res.status(400).json({ error: 'Name and email are required' })
  }
  try {
    const result = await pool.query(
      `INSERT INTO waitlist (name, email) VALUES ($1, $2) RETURNING id, submitted_at, name, email`,
      [name, email]
    )
    res.status(201).json(result.rows[0])
  } catch (err) {
    console.error('Failed to save waitlist signup', err)
    res.status(500).json({ error: 'Failed to join waitlist' })
  }
})

// --- Read all responses for a type (admin only) ---
router.get('/responses/:type', requireAdmin, async (req, res) => {
  const { type } = req.params

  if (type === 'waitlist') {
    const result = await pool.query(
      'SELECT id, submitted_at, name, email FROM waitlist ORDER BY submitted_at DESC'
    )
    return res.json(
      result.rows.map((row) => ({
        id: row.id,
        submittedAt: row.submitted_at,
        name: row.name,
        email: row.email,
      }))
    )
  }

  const table = SURVEY_TABLES[type]
  if (!table) {
    return res.status(400).json({ error: 'Unknown survey type' })
  }
  const result = await pool.query(
    `SELECT id, submitted_at, data FROM ${table} ORDER BY submitted_at DESC`
  )
  // Flatten the JSONB payload alongside id/submittedAt so CSV export gets
  // one flat column per question, instead of one nested "data" column.
  res.json(
    result.rows.map((row) => ({
      id: row.id,
      submittedAt: row.submitted_at,
      ...row.data,
    }))
  )
})

// --- Response counts across all types (admin only) ---
router.get('/counts', requireAdmin, async (req, res) => {
  try {
    const [player, coach, club, waitlist] = await Promise.all([
      pool.query('SELECT COUNT(*) FROM player_responses'),
      pool.query('SELECT COUNT(*) FROM coach_responses'),
      pool.query('SELECT COUNT(*) FROM club_responses'),
      pool.query('SELECT COUNT(*) FROM waitlist'),
    ])
    res.json({
      player: Number(player.rows[0].count),
      coach: Number(coach.rows[0].count),
      club: Number(club.rows[0].count),
      waitlist: Number(waitlist.rows[0].count),
    })
  } catch (err) {
    console.error('Failed to load counts', err)
    res.status(500).json({ error: 'Failed to load counts' })
  }
})

// --- Clear all responses for a type (admin only) ---
router.delete('/responses/:type', requireAdmin, async (req, res) => {
  const { type } = req.params
  try {
    if (type === 'waitlist') {
      await pool.query('DELETE FROM waitlist')
      return res.json({ success: true })
    }
    const table = SURVEY_TABLES[type]
    if (!table) {
      return res.status(400).json({ error: 'Unknown survey type' })
    }
    await pool.query(`DELETE FROM ${table}`)
    res.json({ success: true })
  } catch (err) {
    console.error('Failed to clear responses', err)
    res.status(500).json({ error: 'Failed to clear responses' })
  }
})

export default router
