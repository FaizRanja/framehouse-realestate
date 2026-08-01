import { Router } from 'express';
import {
  createLead,
  getLeads,
  getLeadById,
  updateLeadStatus,
  addLeadNote,
  deleteLead,
} from '../controllers/leadController';
import { authenticateAdmin } from '../middleware/auth';

const router = Router();

router.post('/', createLead);
router.get('/', authenticateAdmin as any, getLeads as any);
router.get('/:id', authenticateAdmin as any, getLeadById as any);
router.put('/:id/status', authenticateAdmin as any, updateLeadStatus as any);
router.post('/:id/notes', authenticateAdmin as any, addLeadNote as any);
router.delete('/:id', authenticateAdmin as any, deleteLead as any);

export default router;
