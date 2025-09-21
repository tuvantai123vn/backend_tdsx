import { Router } from 'express'
import { guard } from '../auth/guard.js'
import { readAll, writeProdRows, appendProdRows } from '../sheets/sheets.service.js'
import { isSunday } from '../utils/dates.js'

const r = Router()

r.get('/', guard(['SQ','QL','CT']), async (req, res) => {
  const { prod } = await readAll()
  // @ts-ignore
  const role = req.user?.role
  // @ts-ignore
  const dept = req.user?.dept
  const data = role === 'CT' ? prod.filter(p => p.BO_PHAN === dept) : prod
  res.json(data)
})

r.post('/bulk', guard(['SQ']), async (req, res) => {
  const rows = req.body.rows as any[]
  const invalid = rows.filter(r => isSunday(r.NGAY_BAT_DAU) || isSunday(r.NGAY_KET_THUC))
  if (invalid.length) return res.status(400).json({ message: 'Không được đặt tiến độ vào Chủ nhật', invalid })
  await writeProdRows(rows as any)
  res.json({ ok: true })
})

r.post('/append', guard(['SQ']), async (req, res) => {
  const rows = req.body.rows as any[]
  const invalid = rows.filter(r => isSunday(r.NGAY_BAT_DAU) || isSunday(r.NGAY_KET_THUC))
  if (invalid.length) return res.status(400).json({ message: 'Không được đặt tiến độ vào Chủ nhật', invalid })
  await appendProdRows(rows as any)
  res.json({ ok: true })
})

export default r
