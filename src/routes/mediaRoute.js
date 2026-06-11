import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import upload from "../middleware/uploadMiddleware.js";

import {
  uploadMedia,
  getAllMedia,
  getMediaById,
  getMyUploads
} from "../controllers/mediaController.js";

const router = express.Router();

router.post(
  "/upload",
  authMiddleware,
  upload.single("image"),
  uploadMedia
);
router.get(
  "/my-uploads",
  authMiddleware,
  getMyUploads
);
router.get(
  "/",
  authMiddleware,
  getAllMedia
);
router.get("/:id", getMediaById);

export default router;