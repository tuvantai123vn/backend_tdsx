import { Router } from 'express'
import { guard } from '../auth/guard.js'
import { readAll } from '../sheets/sheets.service.js'

const r = Router()

r.get('/', guard(['SQ','QL','CT']), async (req, res) => {
  const { mat } = await readAll()
  res.json(mat)
})

export default r
