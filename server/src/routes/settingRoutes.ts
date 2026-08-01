import { Router } from 'express';
import { getSettings, updateSettings } from '../controllers/settingController';
import { authenticateAdmin } from '../middleware/auth';

const router = Router();

router.get('/', getSettings);
router.put('/', authenticateAdmin as any, updateSettings);

export default router;
