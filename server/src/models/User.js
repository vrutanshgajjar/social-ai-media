import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema({
  username: { type: String, unique: true, trim: true, required: true, index: true },
  email:    { type: String, unique: true, trim: true, required: true },
  password: { type: String, required: true },
  bio:      { type: String, default: '' },
  avatarUrl:{ type: String, default: '' },
  followers:[{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  following:[{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }]
}, { timestamps: true });

export default mongoose.model('User', UserSchema);
