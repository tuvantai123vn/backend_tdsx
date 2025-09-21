import { getSheetsClient } from '../config/googleClient.js'
import { SHEETS, prodColumns, matColumns, userColumns, ProdRow, MatRow, UserRow } from './mapping.js'
import { env } from '../config/env.js'

type Range = string

function toObjects<T extends Record<string,string>>(rows: string[][], cols: readonly string[]): T[] {
  return rows.map(r => Object.fromEntries(cols.map((c,i)=>[c, r[i] ?? ''])) as T)
}

export async function readAll() {
  const sheets = getSheetsClient()
  const ranges: Range[] = [
    `${SHEETS.PROD}!A2:Z`,
    `${SHEETS.MAT}!A2:Z`,
    `${SHEETS.USERS}!A2:Z`,
  ]
  const { data } = await sheets.spreadsheets.values.batchGet({ spreadsheetId: env.GOOGLE_SHEETS_ID, ranges })
  const vr = data.valueRanges ?? []
  const prod = toObjects<ProdRow>(vr[0]?.values ?? [], prodColumns)
  const mat  = toObjects<MatRow>(vr[1]?.values ?? [], matColumns)
  const users = toObjects<UserRow>(vr[2]?.values ?? [], userColumns)
  return { prod, mat, users }
}

export async function writeProdRows(rows: ProdRow[]) {
  const sheets = getSheetsClient()
  const values = rows.map(r => (prodColumns as readonly string[]).map(c => r[c] ?? ''))
  await sheets.spreadsheets.values.update({
    spreadsheetId: env.GOOGLE_SHEETS_ID,
    range: `${SHEETS.PROD}!A2`,
    valueInputOption: 'USER_ENTERED',
    requestBody: { values }
  })
}

export async function appendProdRows(rows: ProdRow[]) {
  const sheets = getSheetsClient()
  const values = rows.map(r => (prodColumns as readonly string[]).map(c => r[c] ?? ''))
  await sheets.spreadsheets.values.append({
    spreadsheetId: env.GOOGLE_SHEETS_ID,
    range: `${SHEETS.PROD}!A2`,
    valueInputOption: 'USER_ENTERED',
    insertDataOption: 'INSERT_ROWS',
    requestBody: { values }
  })
}
