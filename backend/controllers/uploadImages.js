import fs from "fs";
import path from "path";
import multer from "multer"; // ✅ needed
import Resume from "../models/resumeModel.js";
import upload from "../middlewares/uploadMiddleware.js";

export const uploadImages = async (req, res) => {
  try {
    // Configure multer to handle images
    upload.fields([
      { name: "profileImg", maxCount: 1 },
      { name: "thumbnail", maxCount: 5 },
    ])(req, res, async (err) => {
      if (err instanceof multer.MulterError) {
        return res.status(400).json({
          message: "File upload failed",
          error: err.message,
        });
      } else if (err) {
        return res.status(400).json({ message: err.message });
      }

      const resumeId = req.params.id;

      const resume = await Resume.findOne({
        _id: resumeId,
        userId: req.user.id,
      });

      if (!resume) {
        return res.status(404).json({ message: "Resume not found" });
      }

      // Define upload folder
      const uploadFolder = path.join(process.cwd(), "uploads");
      const baseUrl = `${req.protocol}://${req.get("host")}/uploads`;

      // Get new files
      const newThumbnail = req.files?.thumbnail?.[0];
      const newProfileImg = req.files?.profileImg?.[0];

      // Replace thumbnail if uploaded
      if (newThumbnail) {
        if (resume.thumbnailLink) {
          const oldThumbnailPath = path.join(
            uploadFolder,
            path.basename(resume.thumbnailLink)
          );
          if (fs.existsSync(oldThumbnailPath)) {
            fs.unlinkSync(oldThumbnailPath);
          }
        }

        resume.thumbnailLink = `${baseUrl}/${newThumbnail.filename}`;
      }

      // Replace profile image if uploaded
      if (newProfileImg) {
        const oldProfilePath = resume.profileInfo?.profilePreviewUrl
          ? path.join(
              uploadFolder,
              path.basename(resume.profileInfo.profilePreviewUrl)
            )
          : null;

        if (oldProfilePath && fs.existsSync(oldProfilePath)) {
          fs.unlinkSync(oldProfilePath);
        }

        resume.profileInfo = resume.profileInfo || {};
        resume.profileInfo.profilePreviewUrl = `${baseUrl}/${newProfileImg.filename}`;
      }

      await resume.save();

      res.status(200).json({
        message: "Images uploaded successfully",
        thumbnailLink: resume.thumbnailLink,
        profilePreviewUrl: resume.profileInfo?.profilePreviewUrl,
      });
    });
  } catch (error) {
    console.error("Upload error:", error);
    res.status(500).json({
      message: "Image upload failed",
      error: error.message,
    });
  }
};
export default uploadImages;