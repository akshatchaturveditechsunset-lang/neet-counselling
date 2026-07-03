import express from 'express';
import { getColleges, addCollege, updateCollege, deleteCollege } from '../controllers/college.controller.js';
import { protect, authorize } from '../middleware/auth.middleware.js';

const router = express.Router();

router.get('/', getColleges);

router.post('/', protect, authorize('admin'), addCollege);
router.put('/:id', protect, authorize('admin'), updateCollege);
router.delete('/:id', protect, authorize('admin'), deleteCollege);

export default router;