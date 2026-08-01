import { Router } from 'express';
import { loginAdmin, getMe } from '../controllers/authController';
import { authenticateAdmin } from '../middleware/auth';

const router = Router();

router.post('/login', loginAdmin);
router.get('/me', authenticateAdmin as any, getMe as any);

export default router;
