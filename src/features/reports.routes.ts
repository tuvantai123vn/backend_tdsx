import { Router } from 'express'
import dayjs from 'dayjs'
import { readAll } from '../sheets/sheets.service.js'
import { guard } from '../auth/guard.js'
import { buildWeeklyReportSheet } from '../utils/excel.js'

const r = Router()

r.get('/weekly', guard(['SQ','QL','CT']), async (_req, res) => {
  const weekStart = dayjs().startOf('week').add(1,'day') // Monday
  const { prod } = await readAll()

  const rows = prod.map(p => ({
    MA_VI_TINH: p.MA_VI_TINH,
    DON_CHI_LENH: p.DON_CHI_LENH,
    MA_SAN_PHAM: p.MA_SAN_PHAM,
    SL_TONG: Number(p.SL_TONG||0),
    SL_TRONG_TUAN: Number(p.SL_DA_LAM||0),
    SL_CON_LAI: Math.max(0, Number(p.SL_TONG||0) - Number(p.SL_DA_LAM||0))
  }))

  const wb = await buildWeeklyReportSheet(rows, `Bao_cao_tuan_${weekStart.format('YYYY_MM_DD')}`)
  res.setHeader('Content-Type','application/vnd.openxmlformats-officedocument.spreadsheetml.sheet')
  res.setHeader('Content-Disposition', `attachment; filename=bao_cao_tuan_${weekStart.format('YYYY_MM_DD')}.xlsx`)
  await wb.xlsx.write(res)
  res.end()
})

export default r
