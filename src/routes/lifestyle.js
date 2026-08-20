import { Router } from 'express';
import { auth } from '../middleware/auth.js';
import { Lifestyle } from '../models/db.js';
const r = Router(); r.use(auth);
r.get('/', async (req, res) => res.json(await Lifestyle.findOne({ userId: req.userId })));
r.put('/', async (req, res) => res.json(await Lifestyle.findOneAndUpdate({ userId: req.userId }, { $set: { ...req.body, userId: req.userId } }, { upsert: true, new: true })));
export default r;
