import { config } from 'dotenv'
config()

function need(k: string): string {
  const v = process.env[k]
  if(!v) throw new Error(`Missing env: ${k}`)
  return v
}

export const env = {
  PORT: Number(process.env.PORT || 4000),
  CLIENT_ORIGIN: need('CLIENT_ORIGIN'),
  JWT_SECRET: need('JWT_SECRET'),
  GOOGLE_SHEETS_ID: need('GOOGLE_SHEETS_ID'),
  GOOGLE_CLIENT_EMAIL: need('GOOGLE_CLIENT_EMAIL'),
  GOOGLE_PRIVATE_KEY: need('GOOGLE_PRIVATE_KEY'),
}
