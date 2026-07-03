import express from 'express';
import { createLead, getLeads, updateLeadStatus, assignLead } from '../controllers/lead.controller.js';
import { protect, authorize } from '../middleware/auth.middleware.js';

const router = express.Router();

router.post('/enquiry', createLead);

router.get('/', protect, authorize('admin', 'counsellor'), getLeads);
router.put('/:id/status', protect, authorize('admin', 'counsellor'), updateLeadStatus);
router.put('/:id/assign', protect, authorize('admin'), assignLead);

export default router;