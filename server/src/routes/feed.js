import express from 'express';
import Post from '../models/Post.js';

const router = express.Router();

// GET /feed?page=1&limit=10
router.get('/', async (req, res) => {
  const page = Math.max(1, Number(req.query.page || 1));
  const limit = Math.min(50, Number(req.query.limit || 10));
  const skip = (page - 1) * limit;

  const [items, total] = await Promise.all([
    Post.find().sort({ createdAt: -1 }).skip(skip).limit(limit)
      .populate('author', 'username avatarUrl'),
    Post.countDocuments()
  ]);

  res.json({
    items,
    page,
    limit,
    total,
    hasMore: skip + items.length < total
  });
});

export default router;
