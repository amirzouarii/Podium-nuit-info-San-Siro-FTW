import express from "express";
import { login } from "../controllers/authController.js";

const router = express.Router();

/**
 * Public auth endpoint - no authentication required
 */
router.post("/login", login);

export default router;
