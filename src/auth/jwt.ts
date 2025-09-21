import jwt from 'jsonwebtoken'
import { env } from '../config/env.js'
import type { JWTPayload } from '../types/index.js'

export function signToken(payload: JWTPayload) {
  return jwt.sign(payload, env.JWT_SECRET, { expiresIn: '7d' })
}

export function verifyToken(token: string) {
  return jwt.verify(token, env.JWT_SECRET) as JWTPayload
}
