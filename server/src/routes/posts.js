import express from 'express';
import { auth } from '../middleware/auth.js';
import Post from '../models/Post.js';

const router = express.Router();

// Create post (text or generated image URL)
router.post('/', auth, async (req, res) => {
  const { text, imageUrl } = req.body;
  if (!text && !imageUrl) return res.status(400).json({ message: 'Text or image required' });
  const post = await Post.create({ author: req.user.id, text: text || '', imageUrl: imageUrl || '' });
  await post.populate('author', 'username avatarUrl');
  res.json(post);
});

// Read post
router.get('/:id', async (req, res) => {
  const post = await Post.findById(req.params.id).populate('author', 'username avatarUrl');
  if (!post) return res.status(404).json({ message: 'Not found' });
  res.json(post);
});

// Update post
router.put('/:id', auth, async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (!post) return res.status(404).json({ message: 'Not found' });
  if (String(post.author) !== req.user.id) return res.status(403).json({ message: 'Forbidden' });
  post.text = req.body.text ?? post.text;
  await post.save();
  await post.populate('author', 'username avatarUrl');
  res.json(post);
});

// Delete post
router.delete('/:id', auth, async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (!post) return res.status(404).json({ message: 'Not found' });
  if (String(post.author) !== req.user.id) return res.status(403).json({ message: 'Forbidden' });
  await post.deleteOne();
  res.json({ message: 'Deleted' });
});

// Like/Unlike
router.post('/:id/like', auth, async (req, res) => {
  const post = await Post.findByIdAndUpdate(req.params.id, { $addToSet: { likes: req.user.id } }, { new: true });
  res.json({ likes: post.likes.length });
});
router.post('/:id/unlike', auth, async (req, res) => {
  const post = await Post.findByIdAndUpdate(req.params.id, { $pull: { likes: req.user.id } }, { new: true });
  res.json({ likes: post.likes.length });
});

// Comments
router.post('/:id/comments', auth, async (req, res) => {
  const { text } = req.body;
  if (!text) return res.status(400).json({ message: 'Text required' });
  const post = await Post.findByIdAndUpdate(
    req.params.id,
    { $push: { comments: { author: req.user.id, text } } },
    { new: true }
  ).populate('comments.author', 'username avatarUrl');
  res.json(post.comments.at(-1));
});

router.get('/:id/comments', async (req, res) => {
  const post = await Post.findById(req.params.id).populate('comments.author', 'username avatarUrl');
  if (!post) return res.status(404).json({ message: 'Not found' });
  res.json(post.comments);
});

export default router;
