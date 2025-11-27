import Resume from '../models/resumeModel.js';
import fs from 'fs';
import path from 'path';

// Create resume
export const createResume = async (req, res) => {
  try {
    const { title } = req.body;

    // Default template
    const defaultResumeData = {
      profileInfo: {
        profileImg: null,
        previewUrl: '',
        fullName: '',
        designation: '',
        summary: '',
      },
      contactInfo: {
        email: '',
        phone: '',
        location: '',
        linkedin: '',
        github: '',
        website: '',
      },
      workExperience: [
        { company: '', role: '', startDate: '', endDate: '', description: '' },
      ],
      education: [
        { degree: '', institution: '', startDate: '', endDate: '' },
      ],
      skills: [{ name: '', progress: 0 }],
      projects: [{ title: '', description: '', github: '', liveDemo: '' }],
      certifications: [{ title: '', issuer: '', year: '' }],
      languages: [{ name: '', progress: 0 }],
      interests: [''],
    };

    const newResume = await Resume.create({
      userId: req.user?._id,
      title,
      ...defaultResumeData,
      ...req.body,
    });

    res.status(201).json(newResume);
  } catch (error) {
    console.error('Error in createResume:', error);
    const payload = { message: 'Failed to create resume', error: error.message };
    if (process.env.NODE_ENV !== 'production') payload.stack = error.stack;
    res.status(500).json(payload);
  }
};

// Get all resumes for user
export const getResume = async (req, res) => {
  try {
    // schema timestamps use `updated_at` (see model) so sort by that field
    const resumes = await Resume.find({ userId: req.user._id }).sort({
      updated_at: -1,
    });
    res.status(200).json({ resumes });
  } catch (error) {
    res.status(500).json({
      message: 'Failed to fetch resumes',
      error: error.message,
    });
  }
};

// Get resume by ID
export const getResumeById = async (req, res) => {
  try {
    const resume = await Resume.findOne({
      _id: req.params.id,
      userId: req.user._id,
    });
    if (!resume) {
      return res.status(404).json({ message: 'Resume not found' });
    }
    res.json(resume);
  } catch (error) {
    res.status(500).json({
      message: 'Failed to fetch resume',
      error: error.message,
    });
  }
};

// Update resume
export const updateResume = async (req, res) => {
  try {
    const existingResume = await Resume.findOne({
      _id: req.params.id,
      userId: req.user._id,
    });
    if (!existingResume) {
      return res.status(404).json({ message: 'Resume not found' });
    }

    Object.assign(existingResume, req.body);
    const savedResume = await existingResume.save();

    res.status(200).json(savedResume);
  } catch (error) {
    res.status(500).json({
      message: 'Failed to update resume',
      error: error.message,
    });
  }
};

// Delete resume
export const deleteResume = async (req, res) => {
  try {
    const resume = await Resume.findOneAndDelete({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!resume) {
      return res.status(404).json({ message: 'Resume not found' });
    }

    const uploadFolder = path.join(process.cwd(), 'uploads');

    // Delete thumbnail if exists
    if (resume.thumbnailLink) {
      const oldThumbnail = path.join(uploadFolder, path.basename(resume.thumbnailLink));
      if (fs.existsSync(oldThumbnail)) fs.unlinkSync(oldThumbnail);
    }

    // Delete profile image if exists
    if (resume.profileInfo?.profilePreviewUrl) {
      const oldProfile = path.join(uploadFolder, path.basename(resume.profileInfo.profilePreviewUrl));
      if (fs.existsSync(oldProfile)) fs.unlinkSync(oldProfile);
    }

    res.status(200).json({ message: 'Resume deleted successfully' });
  } catch (error) {
    res.status(500).json({
      message: 'Failed to delete resume',
      error: error.message,
    });
  }
};
