import express from 'express';
import { auth } from '../middleware/auth.js';
import User from '../models/User.js';

const router = express.Router();

router.post('/:username/follow', auth, async (req, res) => {
  const target = await User.findOne({ username: req.params.username });
  if (!target) return res.status(404).json({ message: 'User not found' });
  if (String(target._id) === req.user.id) return res.status(400).json({ message: 'Cannot follow yourself' });
  await User.findByIdAndUpdate(req.user.id, { $addToSet: { following: target._id } });
  await User.findByIdAndUpdate(target._id, { $addToSet: { followers: req.user.id } });
  res.json({ message: 'Followed' });
});

router.post('/:username/unfollow', auth, async (req, res) => {
  const target = await User.findOne({ username: req.params.username });
  if (!target) return res.status(404).json({ message: 'User not found' });
  await User.findByIdAndUpdate(req.user.id, { $pull: { following: target._id } });
  await User.findByIdAndUpdate(target._id, { $pull: { followers: req.user.id } });
  res.json({ message: 'Unfollowed' });
});

export default router;
