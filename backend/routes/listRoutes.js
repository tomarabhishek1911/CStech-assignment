import express from "express";
import multer from "multer";
import { uploadList, getListsByAgent, getAllLists } from "../controllers/listController.js";
import authMiddleware from "../middlewares/authMiddleware.js";

const router = express.Router();

// Multer storage
const upload = multer({ dest: "uploads/" });

// Upload CSV/Excel & distribute
router.post("/upload", authMiddleware, upload.single("file"), uploadList);

// Get all distributed lists
router.get("/", authMiddleware, getAllLists);

// Get lists by agent ID
router.get("/:agentId", authMiddleware, getListsByAgent);

export default router;
