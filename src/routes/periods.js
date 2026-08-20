import { Router } from 'express';
import { auth } from '../middleware/auth.js';
import { Period } from '../models/db.js';
const r = Router(); r.use(auth);
r.get('/', async (req, res) => res.json(await Period.find({ userId: req.userId }).sort({ startDate: 1 })));
r.post('/', async (req, res) => res.json(await Period.create({ ...req.body, userId: req.userId })));
r.delete('/:id', async (req, res) => { await Period.deleteOne({ _id: req.params.id, userId: req.userId }); res.json({ ok: true }); });
export default r;
