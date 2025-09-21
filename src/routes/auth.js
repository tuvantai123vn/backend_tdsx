import { Router } from 'express';
import jwt from 'jsonwebtoken';
import { readDb } from '../services/store.js';
import { JWT_SECRET } from '../config.js';

const router = Router();
router.post('/login', (req, res) => {
  const { username, password } = req.body;
  const db = readDb();
  const u = db.users.find(x => x.username === username && x.password === password);
  if (!u) return res.status(401).json({ error: 'Sai tài khoản hoặc mật khẩu' });
  const token = jwt.sign({ username: u.username, role: u.role, dept: u.dept }, JWT_SECRET, { expiresIn: '12h' });
  res.json({ token, role: u.role, username: u.username });
});
export default router;
