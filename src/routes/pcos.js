import { Router } from 'express';
import { auth } from '../middleware/auth.js';
import { Pcos } from '../models/db.js';
const r = Router(); r.use(auth);
r.get('/', async (req, res) => res.json(await Pcos.findOne({ userId: req.userId })));
r.put('/', async (req, res) => res.json(await Pcos.findOneAndUpdate({ userId: req.userId }, { $set: { ...req.body, userId: req.userId } }, { upsert: true, new: true })));
export default r;
