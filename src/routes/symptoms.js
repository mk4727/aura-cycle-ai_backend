import { Router } from 'express';
import { auth } from '../middleware/auth.js';
import { Symptom } from '../models/db.js';
const r = Router(); r.use(auth);
r.get('/', async (req, res) => res.json(await Symptom.find({ userId: req.userId }).sort({ date: -1 })));
r.post('/', async (req, res) => res.json(await Symptom.create({ ...req.body, userId: req.userId })));
export default r;
