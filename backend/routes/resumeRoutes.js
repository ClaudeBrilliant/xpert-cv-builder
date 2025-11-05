import express from 'express';
import { protect } from '../middlewares/authMiddleware.js';
import {
  createResume,
  getResumeById,
  getResume,
  updateResume,
  deleteResume,
} from '../controllers/resumeController.js';
import { uploadImages } from '../controllers/uploadImages.js';

const router = express.Router();

// Create a resume
router.post('/', protect, createResume);

// Get all resumes for the logged-in user
router.get('/', protect, getResume);

// Get a single resume by ID
router.get('/:id', protect, getResumeById);

// Update a resume by ID
router.put('/:id', protect, updateResume);

// Delete a resume by ID
router.delete('/:id', protect, deleteResume);

// Upload images for a resume
router.put('/:id/upload-images', protect, uploadImages);

export default router;
