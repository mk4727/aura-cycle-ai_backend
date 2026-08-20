import { Router } from 'express';
import { auth } from '../middleware/auth.js';
import { User } from '../models/db.js';

const r = Router();
r.use(auth);
r.get('/', async (req, res) => {
  const u = await User.findById(req.userId);
  if (!u) return res.status(404).json({ error: 'Not found' });
  res.json({ id: u._id, name: u.name, email: u.email, mobile: u.mobile || '', age: u.age, language: u.language, onboarded: u.onboarded });
});
r.patch('/', async (req, res) => {
  const { name, age, language, onboarded, mobile } = req.body;
  const u = await User.findByIdAndUpdate(req.userId, { $set: { name, age, language, onboarded, mobile } }, { new: true });
  res.json({ id: u._id, name: u.name, email: u.email, mobile: u.mobile || '', age: u.age, language: u.language, onboarded: u.onboarded });
});
export default r;
