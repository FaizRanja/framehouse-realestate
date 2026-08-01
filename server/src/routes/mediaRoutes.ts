import { Router } from 'express';
import { uploadMedia, getMediaList, deleteMedia } from '../controllers/mediaController';
import { authenticateAdmin } from '../middleware/auth';
import { uploadMiddleware } from '../middleware/upload';

const router = Router();

router.get('/', authenticateAdmin as any, getMediaList);
router.post('/upload', authenticateAdmin as any, uploadMiddleware.single('file'), uploadMedia);
router.delete('/:id', authenticateAdmin as any, deleteMedia);

export default router;
