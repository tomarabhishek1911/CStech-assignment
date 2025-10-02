import express from "express";
import { loginUser, registerUser } from "../controllers/authController.js";

const router = express.Router();

// Seed admin if needed
router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({ name, email, password: Password });
    await user.save();
    res.status(201).json({ message: "Admin registered successfully" });
  } catch (err) {
    res.status(500).json({ message: "Error registering admin" });
  }
});
// Admin login
router.post("/login", loginUser);

export default router;
