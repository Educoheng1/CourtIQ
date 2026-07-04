import pg from 'pg'

const { Pool } = pg

// Render's Postgres (and most managed Postgres providers) require SSL for
// any connection that isn't to localhost. Local development against a
// plain local Postgres instance doesn't need it.
const connectionString = process.env.DATABASE_URL
const needsSsl = Boolean(connectionString) && !connectionString.includes('localhost')

export const pool = new Pool({
  connectionString,
  ssl: needsSsl ? { rejectUnauthorized: false } : false,
})

export async function initDb() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS player_responses (
      id SERIAL PRIMARY KEY,
      submitted_at TIMESTAMPTZ NOT NULL DEFAULT now(),
      data JSONB NOT NULL
    );
  `)

  await pool.query(`
    CREATE TABLE IF NOT EXISTS coach_responses (
      id SERIAL PRIMARY KEY,
      submitted_at TIMESTAMPTZ NOT NULL DEFAULT now(),
      data JSONB NOT NULL
    );
  `)

  await pool.query(`
    CREATE TABLE IF NOT EXISTS club_responses (
      id SERIAL PRIMARY KEY,
      submitted_at TIMESTAMPTZ NOT NULL DEFAULT now(),
      data JSONB NOT NULL
    );
  `)

  await pool.query(`
    CREATE TABLE IF NOT EXISTS waitlist (
      id SERIAL PRIMARY KEY,
      submitted_at TIMESTAMPTZ NOT NULL DEFAULT now(),
      name TEXT NOT NULL,
      email TEXT NOT NULL
    );
  `)
}
