import { Router } from 'express';
import { readDb } from '../services/store.js';
const router = Router();
router.get('/audits', (req,res)=>{
  const { orderId } = req.query;
  const db = readDb();
  let audits = db.audits;
  if (orderId) audits = audits.filter(a=> a.after?.orderId === orderId || a.before?.orderId === orderId);
  audits = audits.sort((a,b)=> new Date(b.ts)-new Date(a.ts));
  res.json(audits);
});
export default router;
