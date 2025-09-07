import mongoose from 'mongoose';

const CommentSchema = new mongoose.Schema({
  author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  text:   { type: String, required: true }
}, { timestamps: true });

const PostSchema = new mongoose.Schema({
  author:  { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  text:    { type: String, trim: true, maxlength: 280 },
  imageUrl:{ type: String, default: '' },
  likes:   [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  comments:[CommentSchema]
}, { timestamps: true });

export default mongoose.model('Post', PostSchema);
