import { Router } from 'express';
import { readDb, writeDb } from '../services/store.js';
import { loadOrders } from '../services/googleSheets.js';
import { auth } from '../middleware/auth.js';
import { allow } from '../middleware/rbac.js';
import { randomUUID } from 'crypto';

const router = Router();

router.get('/orders', auth(false), async (req,res)=>{
  const date = String(req.query.date || '');
  const src = await loadOrders();
  let orders = src.length ? src : readDb().orders;
  let filtered = orders;
  if (date) filtered = orders.filter(o=> o.dueDate >= date);
  const role = req.user?.role;
  if (role === 'in'){
    filtered = filtered.filter(o=> o.dept !== 'sinh_quan');
    filtered = filtered.map(({ customer, ...rest })=> ({ ...rest, customer: '(ẩn)' }));
  }
  res.json(filtered);
});

router.get('/orders/:id', auth(), (req,res)=>{
  const { id } = req.params;
  const db = readDb();
  const order = db.orders.find(o=>o.id===id);
  if (!order) return res.status(404).json({ error:'Không tìm thấy' });
  const histories = db.progresses.filter(p=>p.orderId===id);
  res.json({ ...order, histories });
});

router.post('/progress', auth(), allow('sinh_quan','chu_quan'), (req,res)=>{
  const { orderId, date, shift, qty } = req.body;
  const db = readDb();
  const order = db.orders.find(o=>o.id===orderId);
  if (!order) return res.status(404).json({ error:'Order không tồn tại' });
  const rec = { id: randomUUID(), orderId, date, shift, qty, user: req.user.username };
  db.progresses.push(rec);
  db.audits.push({ id: randomUUID(), entity:'progress', action:'create', user:req.user.username, ts:new Date().toISOString(), before:null, after:rec });
  writeDb(db);
  const exceeded = qty > (order.planPer8h || 0);
  res.json({ ok:true, exceeded, record: rec });
});

export default router;
