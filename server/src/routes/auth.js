import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const router = express.Router();

router.post('/register', async (req, res) => {
  try {
    const { username, email, password, bio, avatarUrl } = req.body;
    if (!username || !email || !password) return res.status(400).json({ message: 'Missing fields' });
    const hash = await bcrypt.hash(password, 12);
    const user = await User.create({ username, email, password: hash, bio: bio || '', avatarUrl: avatarUrl || '' });
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
    res.json({ token, user: { id: user._id, username: user.username, avatarUrl: user.avatarUrl, bio: user.bio } });
  } catch (e) {
    const msg = e.code === 11000 ? 'Username or email already exists' : e.message;
    res.status(400).json({ message: msg });
  }
});

router.post('/login', async (req, res) => {
  const { emailOrUsername, password } = req.body;
  const user = await User.findOne({ $or: [{ email: emailOrUsername }, { username: emailOrUsername }] });
  if (!user) return res.status(400).json({ message: 'Invalid credentials' });
  const ok = await bcrypt.compare(password, user.password);
  if (!ok) return res.status(400).json({ message: 'Invalid credentials' });
  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
  res.json({ token, user: { id: user._id, username: user.username, avatarUrl: user.avatarUrl, bio: user.bio } });
});

export default router;
