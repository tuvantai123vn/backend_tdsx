import type { Request, Response, NextFunction } from 'express'
import { verifyToken } from './jwt.js'
import type { Role } from '../types/index.js'

export function guard(roles: Role[]){
  return (req: Request, res: Response, next: NextFunction) => {
    const h = req.headers.authorization || ''
    const token = h.startsWith('Bearer ') ? h.slice(7) : ''
    if(!token) return res.status(401).json({ message: 'Unauthenticated' })
    try {
      const user = verifyToken(token)
      // @ts-ignore
      req.user = user
      if (!roles.includes(user.role)) return res.status(403).json({ message: 'Forbidden' })
      next()
    } catch (e) {
      return res.status(401).json({ message: 'Invalid token' })
    }
  }
}
