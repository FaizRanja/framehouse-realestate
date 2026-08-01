import { Router } from 'express';
import { getPricingPlans, createPricingPlan, updatePricingPlan, deletePricingPlan } from '../controllers/pricingController';
import { authenticateAdmin } from '../middleware/auth';

const router = Router();

router.get('/', getPricingPlans);
router.post('/', authenticateAdmin as any, createPricingPlan);
router.put('/:id', authenticateAdmin as any, updatePricingPlan);
router.delete('/:id', authenticateAdmin as any, deletePricingPlan);

export default router;
