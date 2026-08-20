import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { User } from '../models/db.js';

const r = Router();
const sign = (id) => jwt.sign({ sub: id }, process.env.JWT_SECRET || 'dev-secret', { expiresIn: '30d' });
const publicUser = (u) => ({
  id: u._id, name: u.name, email: u.email, mobile: u.mobile || '',
  age: u.age, language: u.language, onboarded: u.onboarded,
});

// Friendly hint: these endpoints are POST-only. Opening them in a browser sends GET.
r.get('/signup', (_req, res) => res.status(405).json({ error: 'Use POST /api/auth/signup with a JSON body { name, email, password, age }' }));
r.get('/login', (_req, res) => res.status(405).json({ error: 'Use POST /api/auth/login with a JSON body { email, password }' }));

r.post('/signup', async (req, res, next) => {
  try {
    const { name, email, password, mobile, age } = req.body;
    if (!name || !email || !password) return res.status(400).json({ error: 'Missing fields' });
    if (await User.findOne({ email })) return res.status(409).json({ error: 'Email already used' });
    const u = await User.create({ name, email, mobile, age, passwordHash: await bcrypt.hash(password, 10) });
    res.json({ token: sign(u._id.toString()), user: publicUser(u) });
  } catch (e) { next(e); }
});

r.post('/login', async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const u = await User.findOne({ email });
    if (!u || !(await bcrypt.compare(password, u.passwordHash))) return res.status(401).json({ error: 'Invalid credentials' });
    res.json({ token: sign(u._id.toString()), user: publicUser(u) });
  } catch (e) { next(e); }
});

export default r;
