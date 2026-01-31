import { Router } from 'express';
import { getAgents } from '../controllers/userController';
import { authMiddleware } from '../middleware/auth';

const router = Router();

router.get('/agents', authMiddleware, getAgents);

export default router;
