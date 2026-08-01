import { Router } from 'express';
import { getTestimonials, createTestimonial, updateTestimonial, deleteTestimonial } from '../controllers/testimonialController';
import { authenticateAdmin } from '../middleware/auth';

const router = Router();

router.get('/', getTestimonials);
router.post('/', authenticateAdmin as any, createTestimonial);
router.put('/:id', authenticateAdmin as any, updateTestimonial);
router.delete('/:id', authenticateAdmin as any, deleteTestimonial);

export default router;
