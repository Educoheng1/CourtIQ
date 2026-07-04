// Talks to the Express + Postgres backend in /server. In local dev, Vite
// proxies /api to the backend (see vite.config.js); in production the same
// Node server serves both the API and the built frontend, so relative URLs
// work in both places.

const API_BASE = '/api'

async function parseErrorMessage(res, fallback) {
  try {
    const body = await res.json()
    return body?.error || fallback
  } catch {
    return fallback
  }
}

export async function saveResponse(type, data) {
  const endpoint = type === 'waitlist' ? `${API_BASE}/waitlist` : `${API_BASE}/responses/${type}`
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  if (!res.ok) {
    throw new Error(await parseErrorMessage(res, 'Failed to save response'))
  }
  return res.json()
}

export async function getResponses(type, adminKey) {
  const res = await fetch(`${API_BASE}/responses/${type}`, {
    headers: { 'x-admin-key': adminKey },
  })
  if (!res.ok) {
    throw new Error(await parseErrorMessage(res, 'Failed to load responses'))
  }
  return res.json()
}

export async function getCounts(adminKey) {
  const res = await fetch(`${API_BASE}/counts`, {
    headers: { 'x-admin-key': adminKey },
  })
  if (!res.ok) {
    throw new Error(await parseErrorMessage(res, 'Failed to load counts'))
  }
  return res.json()
}

export async function clearResponses(type, adminKey) {
  const res = await fetch(`${API_BASE}/responses/${type}`, {
    method: 'DELETE',
    headers: { 'x-admin-key': adminKey },
  })
  if (!res.ok) {
    throw new Error(await parseErrorMessage(res, 'Failed to clear responses'))
  }
  return res.json()
}
