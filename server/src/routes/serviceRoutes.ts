import { Router } from 'express';
import { getServices, createService, updateService, deleteService } from '../controllers/serviceController';
import { authenticateAdmin } from '../middleware/auth';

const router = Router();

router.get('/', getServices);
router.post('/', authenticateAdmin as any, createService);
router.put('/:id', authenticateAdmin as any, updateService);
router.delete('/:id', authenticateAdmin as any, deleteService);

export default router;
