import { Router } from 'express';
import { readDb } from '../services/store.js';
import XLSX from 'xlsx';

const router = Router();

router.get('/reports/weekly', (req,res)=>{
  const start = String(req.query.start);
  const db = readDb();
  const s = new Date(start);
  const end = new Date(s); end.setDate(s.getDate()+7);
  const between = (d)=>{ const x = new Date(d).getTime(); return x>=s.getTime() && x<end.getTime(); };
  const doneByOrder = new Map();
  for (const p of db.progresses.filter(p=>between(p.date))){
    doneByOrder.set(p.orderId, (doneByOrder.get(p.orderId)||0)+p.qty);
  }
  const result = db.orders.map(o=>{
    const done = doneByOrder.get(o.id)||0;
    const remain = Math.max((o.totalPlan||0)-done, 0);
    return { id:o.id, itemCode:o.itemCode, done, remain };
  });
  res.json(result);
});

router.get('/reports/weekly.xlsx', (req,res)=>{
  const start = String(req.query.start);
  const s = new Date(start); const end = new Date(s); end.setDate(s.getDate()+7);
  const db = readDb();
  const between = (d)=>{ const x=new Date(d).getTime(); return x>=s.getTime() && x<end.getTime(); };
  const doneByOrder = new Map();
  for (const p of db.progresses.filter(p=>between(p.date))){ doneByOrder.set(p.orderId,(doneByOrder.get(p.orderId)||0)+p.qty); }
  const rows = db.orders.map(o=>({
    "Mã_ĐH":o.id, "Mã_hàng":o.itemCode, "Đã_làm": doneByOrder.get(o.id)||0, "Còn_lại": max0((o.totalPlan||0)-(doneByOrder.get(o.id)||0))
  }));
  function max0(x){ return x>0? x:0; }
  const wb = XLSX.utils.book_new();
  const ws = XLSX.utils.json_to_sheet(rows);
  XLSX.utils.book_append_sheet(wb, ws, 'BaoCaoTuan');
  const buf = XLSX.write(wb, { type:'buffer', bookType:'xlsx' });
  res.setHeader('Content-Disposition', `attachment; filename=bao_cao_tuan_${start}.xlsx`);
  res.type('application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
  res.send(buf);
});

export default router;
