import jwt from 'jsonwebtoken';
import { JWT_SECRET } from '../config.js';
export function auth(required = true){
  return (req,res,next)=>{
    const token = (req.headers.authorization || '').replace('Bearer ','');
    if (!token){ if (!required) return next(); return res.status(401).json({ error:'Unauthenticated' }); }
    try{ req.user = jwt.verify(token, JWT_SECRET); next(); }
    catch{ return res.status(401).json({ error:'Invalid token' }); }
  };
}
