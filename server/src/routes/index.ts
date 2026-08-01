import { Router } from 'express';
import authRoutes from './authRoutes';
import projectRoutes from './projectRoutes';
import leadRoutes from './leadRoutes';
import serviceRoutes from './serviceRoutes';
import pricingRoutes from './pricingRoutes';
import testimonialRoutes from './testimonialRoutes';
import settingRoutes from './settingRoutes';
import mediaRoutes from './mediaRoutes';
import statsRoutes from './statsRoutes';

const router = Router();

router.use('/auth', authRoutes);
router.use('/projects', projectRoutes);
router.use('/leads', leadRoutes);
router.use('/services', serviceRoutes);
router.use('/pricing', pricingRoutes);
router.use('/testimonials', testimonialRoutes);
router.use('/settings', settingRoutes);
router.use('/media', mediaRoutes);
router.use('/stats', statsRoutes);

export default router;
