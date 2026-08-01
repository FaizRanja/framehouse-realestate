import { Router } from 'express';
import { getDashboardStats } from '../controllers/statsController';
import { authenticateAdmin } from '../middleware/auth';

const router = Router();

router.get('/', authenticateAdmin as any, getDashboardStats as any);

export default router;
