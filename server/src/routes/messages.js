import express from 'express';
import { auth } from '../middleware/auth.js';
import Message from '../models/Message.js';
import Conversation from '../models/Conversation.js';

const router = express.Router();

router.get('/:conversationId', auth, async (req, res) => {
  const { conversationId } = req.params;
  const msgs = await Message.find({ conversation: conversationId })
    .sort({ createdAt: 1 })
    .populate('sender', 'username avatarUrl');
  res.json(msgs);
});

router.post('/:conversationId', auth, async (req, res) => {
  const { conversationId } = req.params;
  const convo = await Conversation.findById(conversationId);
  if (!convo || !convo.participants.some(id => String(id) === req.user.id))
    return res.status(403).json({ message: 'Forbidden' });

  const msg = await Message.create({
    conversation: conversationId,
    sender: req.user.id,
    text: req.body.text || ''
  });
  await msg.populate('sender', 'username avatarUrl');

  // notify via socket.io
  req.io.to(conversationId).emit('message:new', msg);
  res.json(msg);
});

export default router;
