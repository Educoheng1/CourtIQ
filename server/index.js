import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import path from 'path'
import { fileURLToPath } from 'url'
import apiRouter from './routes.js'
import { initDb } from './db.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const app = express()

app.use(cors())
app.use(express.json({ limit: '1mb' }))

app.get('/api/health', (req, res) => res.json({ ok: true }))
app.use('/api', apiRouter)

// Serve the built React app (created by `npm run build`) and let client-side
// routing (there isn't any real routing here, but this keeps refreshes on
// any path working) fall back to index.html.
const distPath = path.join(__dirname, '..', 'dist')
app.use(express.static(distPath))
app.get('*', (req, res) => {
  res.sendFile(path.join(distPath, 'index.html'))
})

const port = process.env.PORT || 3001

initDb()
  .then(() => {
    app.listen(port, () => {
      console.log(`CourtIQ AI server listening on port ${port}`)
    })
  })
  .catch((err) => {
    console.error('Failed to initialize the database:', err)
    process.exit(1)
  })
