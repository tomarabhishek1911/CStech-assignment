import express from "express";
import { addAgent, getAgents, deleteAgent } from "../controllers/agentController.js";
import authMiddleware from "../middlewares/authMiddleware.js";

const router = express.Router();

// Admin must be logged in (JWT protected)
router.post("/", authMiddleware, addAgent);
router.get("/", authMiddleware, getAgents);
router.delete("/:id", authMiddleware, deleteAgent);

export default router;
