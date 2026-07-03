import express from 'express';
import { askCounsellor } from '../controllers/ai.controller.js';

const router = express.Router();

router.post('/ask', askCounsellor);

export default router;