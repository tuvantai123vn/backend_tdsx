import { Router } from 'express'
import { guard } from '../auth/guard.js'
import { readAll } from '../sheets/sheets.service.js'

const r = Router()

r.get('/', guard(['SQ']), async (_req, res) => {
  const { users } = await readAll()
  res.json(users)
})

export default r
