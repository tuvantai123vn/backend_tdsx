import { google } from 'googleapis';
import { SHEET_ID, SHEET_RANGE, SVC_EMAIL, SVC_KEY, DATA_SOURCE } from '../config.js';
import XLSX from 'xlsx';
import fs from 'fs';

export async function loadOrders(){
  if (DATA_SOURCE === 'sheets' && SVC_EMAIL && SVC_KEY && SHEET_ID){
    const jwt = new google.auth.JWT(SVC_EMAIL, undefined, SVC_KEY, ['https://www.googleapis.com/auth/spreadsheets.readonly']);
    const sheets = google.sheets({ version: 'v4', auth: jwt });
    const res = await sheets.spreadsheets.values.get({ spreadsheetId: SHEET_ID, range: SHEET_RANGE });
    const rows = res.data.values || [];
    return parseRows(rows);
  }
  const localXlsx = './server/data/orders.xlsx';
  if (fs.existsSync(localXlsx)){
    const wb = XLSX.readFile(localXlsx);
    const ws = wb.Sheets[wb.SheetNames[0]];
    const rows = XLSX.utils.sheet_to_json(ws, { header: 1 });
    return parseRows(rows);
  }
  return [];
}

function parseRows(rows){
  if (!rows.length) return [];
  const [header, ...data] = rows;
  const idx = (k) => header.findIndex((h) => String(h).trim().toLowerCase() === k);
  const map = { id: idx('id'), itemCode: idx('itemcode'), customer: idx('customer'), dept: idx('dept'),
                dueDate: idx('duedate'), planPer8h: idx('planper8h'), totalPlan: idx('totalplan'), status: idx('status') };
  return data.filter(r=>r && r.length).map((r)=>({
    id: String(r[map.id] ?? ''),
    itemCode: String(r[map.itemCode] ?? ''),
    customer: String(r[map.customer] ?? ''),
    dept: String(r[map.dept] ?? ''),
    dueDate: String(r[map.dueDate] ?? ''),
    planPer8h: Number(r[map.planPer8h] ?? 0),
    totalPlan: r[map.totalPlan] ? Number(r[map.totalPlan]) : undefined,
    status: r[map.status] ? String(r[map.status]) : undefined,
  }));
}
