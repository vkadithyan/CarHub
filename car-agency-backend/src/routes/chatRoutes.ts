import { Router } from 'express';
import {
  getConversations,
  getOrCreateConversation,
  getMessages,
  sendMessage,
} from '../controllers/chatController';
import { authMiddleware } from '../middleware/auth';

const router = Router();

router.get('/conversations', authMiddleware, getConversations);
router.post('/conversations', authMiddleware, getOrCreateConversation);
router.get('/:conversationId/messages', authMiddleware, getMessages);
router.post('/messages', authMiddleware, sendMessage);

export default router;
