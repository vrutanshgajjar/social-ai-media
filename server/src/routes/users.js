import express from 'express';
import { auth } from '../middleware/auth.js';
import User from '../models/User.js';
import Post from '../models/Post.js';

const router = express.Router();

router.get('/me', auth, async (req, res) => {
  const me = await User.findById(req.user.id).select('-password');
  res.json(me);
});

router.get('/:username', async (req, res) => {
  const user = await User.findOne({ username: req.params.username }).select('-password');
  if (!user) return res.status(404).json({ message: 'Not found' });
  const posts = await Post.find({ author: user._id }).sort({ createdAt: -1 }).limit(50).populate('author', 'username avatarUrl');
  res.json({ user, posts });
});

router.put('/me', auth, async (req, res) => {
  const { bio, avatarUrl, username } = req.body;
  const updated = await User.findByIdAndUpdate(req.user.id, { bio, avatarUrl, username }, { new: true }).select('-password');
  res.json(updated);
});

export default router;
