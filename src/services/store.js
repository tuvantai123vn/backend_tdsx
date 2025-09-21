import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DB_PATH = path.resolve(__dirname, '../../data/seed.json');

const defaultDb = {
  orders: [
    { id: 'D001', itemCode: 'MH-001', customer: 'A Corp', dept: 'in', dueDate: '2025-09-16', planPer8h: 100, totalPlan: 1000, status:'Đang làm' },
    { id: 'D002', itemCode: 'MH-002', customer: 'B Co', dept: 'sinh_quan', dueDate: '2025-09-17', planPer8h: 80, totalPlan: 800, status:'Chờ' }
  ],
  progresses: [],
  users: [
    { username: 'in01', password: '123456', role: 'in', dept: 'in' },
    { username: 'sinhquan01', password: '123456', role: 'sinh_quan' },
    { username: 'chuquan', password: '123456', role: 'chu_quan' }
  ],
  audits: []
};

function ensureDb(){
  if (!fs.existsSync(DB_PATH)){
    fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
    fs.writeFileSync(DB_PATH, JSON.stringify(defaultDb, null, 2), 'utf8');
  }
}
export function readDb(){ ensureDb(); return JSON.parse(fs.readFileSync(DB_PATH, 'utf8')); }
export function writeDb(db){ fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2), 'utf8'); }
