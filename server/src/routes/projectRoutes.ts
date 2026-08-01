import { Router } from 'express';
import {
  getProjects,
  getProjectBySlug,
  createProject,
  updateProject,
  deleteProject,
} from '../controllers/projectController';
import { authenticateAdmin } from '../middleware/auth';

const router = Router();

router.get('/', getProjects);
router.get('/:slug', getProjectBySlug);
router.post('/', authenticateAdmin as any, createProject);
router.put('/:id', authenticateAdmin as any, updateProject);
router.delete('/:id', authenticateAdmin as any, deleteProject);

export default router;
