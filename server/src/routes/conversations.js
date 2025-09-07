import express from 'express';
import { auth } from '../middleware/auth.js';
import Conversation from '../models/Conversation.js';

const router = express.Router();

router.post('/', auth, async (req, res) => {
  const { participantIds } = req.body; // includes self for groups or dm partner
  const unique = Array.from(new Set([req.user.id, ...(participantIds || [])]));
  const convo = await Conversation.create({ participants: unique });
  res.json(convo);
});

router.get('/', auth, async (req, res) => {
  const convos = await Conversation.find({ participants: req.user.id })
    .sort({ updatedAt: -1 })
    .populate('participants', 'username avatarUrl');
  res.json(convos);
});

export default router;
