import mongoose from 'mongoose';
const ConversationSchema = new mongoose.Schema({
  participants: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }] // 2+ for groups
}, { timestamps: true });

export default mongoose.model('Conversation', ConversationSchema);
