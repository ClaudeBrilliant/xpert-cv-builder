import express from 'express';
import { protect } from '../middlewares/authMiddleware.js';
import {
  generateResume,
  enhanceContent,
  getSuggestions,
  autoFillResume,
} from '../controllers/aiController.js';

const router = express.Router();

// All AI routes require authentication
router.post('/generate', protect, generateResume);
router.post('/enhance', protect, enhanceContent);
router.post('/suggestions', protect, getSuggestions);
router.post('/autofill', protect, autoFillResume);

export default router;

