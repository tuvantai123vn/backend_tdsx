import express from 'express';
import cors from 'cors';
import { PORT } from './config.js';
import authRoutes from './routes/auth.js';
import orderRoutes from './routes/orders.js';
import reportRoutes from './routes/reports.js';
import auditsRoutes from './routes/audits.js';

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api', orderRoutes);
app.use('/api', reportRoutes);
app.use('/api', auditsRoutes);

app.get('/api/health', (_req,res)=>res.json({ ok:true }));

app.listen(PORT, ()=> console.log(`API http://localhost:${PORT}`));
