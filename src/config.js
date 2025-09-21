import dotenv from 'dotenv';
dotenv.config();
export const PORT = Number(process.env.PORT || 4000);
export const JWT_SECRET = process.env.JWT_SECRET || 'devsecret';
export const DATA_SOURCE = (process.env.DATA_SOURCE || 'local');
export const SHEET_ID = process.env.GOOGLE_SHEETS_SPREADSHEET_ID || '';
export const SHEET_RANGE = process.env.GOOGLE_SHEETS_RANGE || 'Orders!A1:Z999';
export const SVC_EMAIL = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL || '';
export const SVC_KEY = (process.env.GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY || '').replace(/\n/g, '\n');
