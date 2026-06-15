import mongoose from 'mongoose';

const chatMessageSchema = new mongoose.Schema({
  sender: {
    type: String,
    required: true,
    enum: ['bot', 'user', 'agent']
  },
  text: {
    type: String,
    required: true
  },
  time: {
    type: Date,
    default: Date.now
  }
});

const chatSchema = new mongoose.Schema({
  id: {
    type: String, // Chat session ID e.g. chat-######
    required: true,
    unique: true
  },
  messages: [chatMessageSchema],
  isEscalated: {
    type: Boolean,
    default: false
  },
  agentInfo: {
    name: { type: String },
    role: { type: String },
    rating: { type: String }
  }
}, {
  timestamps: true
});

const Chat = mongoose.models.Chat || mongoose.model('Chat', chatSchema);
export default Chat;
