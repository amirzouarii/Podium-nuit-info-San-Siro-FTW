import express from "express";
import { adminAuth } from "../middleware/authMiddleware.js";
import {
  addTeam,
  removeTeam,
  addPoints,
  removePoints,
  getAllTeams,
  getTeamById,
  updateTeam,
  resetTeamPoints,
  resetAllPoints,
} from "../controllers/adminController.js";

const router = express.Router();

/**
 * All admin routes are protected with Basic Auth middleware
 */

// Team management endpoints
router.post("/teams", adminAuth, addTeam); // Create a new team
router.delete("/teams/:id", adminAuth, removeTeam); // Delete a team
router.get("/teams", adminAuth, getAllTeams); // Get all teams
router.get("/teams/:id", adminAuth, getTeamById); // Get team by ID
router.put("/teams/:id", adminAuth, updateTeam); // Update team details


// Points management endpoints
router.post("/points/add", adminAuth, addPoints); // Add points to a team
router.post("/points/remove", adminAuth, removePoints); // Remove points from a team
router.post("/points/reset/:teamId", adminAuth, resetTeamPoints); // Reset specific team points
router.post("/points/reset-all", adminAuth, resetAllPoints); // Reset all teams' points

export default router;
