import express from 'express';
import Chat from '../models/Chat.js';
import { verifyAdmin } from './auth.js';

const router = express.Router();

// GET all chats (Admin only)
router.get('/', verifyAdmin, async (req, res) => {
  try {
    const chats = await Chat.find().sort({ updatedAt: -1 });
    res.json(chats);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST save/sync a chat session
router.post('/', async (req, res) => {
  try {
    const { id, messages, isEscalated, agentInfo } = req.body;
    if (!id || !messages) {
      return res.status(400).json({ error: 'Chat ID and messages are required' });
    }

    // Find and update or create chat session
    const chatSession = await Chat.findOneAndUpdate(
      { id },
      { messages, isEscalated, agentInfo },
      { new: true, upsert: true }
    );

    res.json(chatSession);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
