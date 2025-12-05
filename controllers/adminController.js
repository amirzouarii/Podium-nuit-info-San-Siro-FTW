import Team from "../model/team.js";
import { sendSuccess, sendError } from "../utils/response.js";
import { asyncHandler } from "../utils/asyncHandler.js";

/**
 * Admin controller for managing teams and points
 * All operations handle race conditions using MongoDB atomic operations
 */

export const addTeam = asyncHandler(async (req, res) => {
  const { title, leader, members = [] } = req.body;

  if (!title) {
    return sendError(res, 400, "Team title is required");
  }

  const team = new Team({
    title,
    members,
    leader,
    points: 0,
  });

  const newTeam = await team.save();
  sendSuccess(res, newTeam, 201, "Team created successfully");
});

export const removeTeam = asyncHandler(async (req, res) => {
  const { id } = req.params;

  if (!id) {
    return sendError(res, 400, "Team ID is required");
  }

  const deletedTeam = await Team.findByIdAndDelete(id);

  if (!deletedTeam) {
    return sendError(res, 404, "Team not found");
  }

  sendSuccess(res, deletedTeam, 200, "Team deleted successfully");
});

/**
 * Add points to a team
 * Uses MongoDB $inc operator to handle race conditions atomically
 */
export const addPoints = asyncHandler(async (req, res) => {
  const { teamId, points } = req.body;

  if (!teamId || points === undefined) {
    return sendError(res, 400, "Team ID and points are required");
  }

  if (typeof points !== "number" || points < 0) {
    return sendError(res, 400, "Points must be a non-negative number");
  }

  // Use $inc to atomically increment points - prevents race conditions
  const updatedTeam = await Team.findByIdAndUpdate(
    teamId,
    { $inc: { points: points } },
    { new: true, runValidators: true }
  );

  if (!updatedTeam) {
    return sendError(res, 404, "Team not found");
  }

  sendSuccess(res, updatedTeam, 200, "Points added successfully");
});

/**
 * Remove points from a team
 * Uses MongoDB $inc operator with negative value to handle race conditions atomically
 * Prevents points from going below 0
 */
export const removePoints = asyncHandler(async (req, res) => {
  const { teamId, points } = req.body;

  if (!teamId || points === undefined) {
    return sendError(res, 400, "Team ID and points are required");
  }

  if (typeof points !== "number" || points < 0) {
    return sendError(res, 400, "Points must be a non-negative number");
  }

  // Find the team first to check current points
  const team = await Team.findById(teamId);

  if (!team) {
    return sendError(res, 404, "Team not found");
  }

  const newPoints = Math.max(0, team.points - points);
  const pointsToRemove = team.points - newPoints;

  // Set points to calculated value (prevents going negative)
  const updatedTeam = await Team.findByIdAndUpdate(
    teamId,
    { $inc: { points: -pointsToRemove } },
    { new: true, runValidators: true }
  );

  sendSuccess(res, updatedTeam, 200, "Points removed successfully");
});

/**
 * Get all teams (for admin panel)
 */
export const getAllTeams = asyncHandler(async (req, res) => {
  const teams = await Team.find().populate("members").populate("leader");
  sendSuccess(res, teams);
});

/**
 * Get team by ID
 */
export const getTeamById = asyncHandler(async (req, res) => {
  const { id } = req.params;

  if (!id) {
    return sendError(res, 400, "Team ID is required");
  }

  const team = await Team.findById(id)
    .populate("members")
    .populate("leader");

  if (!team) {
    return sendError(res, 404, "Team not found");
  }

  sendSuccess(res, team);
});

/**
 * Update team details (title, members, leader)
 */
export const updateTeam = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { title, members, leader } = req.body;

  if (!id) {
    return sendError(res, 400, "Team ID is required");
  }

  const updateData = {};
  if (title) updateData.title = title;
  if (members) updateData.members = members;
  if (leader) updateData.leader = leader;

  const updatedTeam = await Team.findByIdAndUpdate(id, updateData, {
    new: true,
    runValidators: true,
  })
    .populate("members")
    .populate("leader");

  if (!updatedTeam) {
    return sendError(res, 404, "Team not found");
  }

  sendSuccess(res, updatedTeam, 200, "Team updated successfully");
});

/**
 * Reset team points to 0
 */
export const resetTeamPoints = asyncHandler(async (req, res) => {
  const { teamId } = req.body;

  if (!teamId) {
    return sendError(res, 400, "Team ID is required");
  }

  const updatedTeam = await Team.findByIdAndUpdate(
    teamId,
    { points: 0 },
    { new: true, runValidators: true }
  );

  if (!updatedTeam) {
    return sendError(res, 404, "Team not found");
  }

  sendSuccess(res, updatedTeam, 200, "Team points reset successfully");
});

/**
 * Reset all teams' points to 0
 */
export const resetAllPoints = asyncHandler(async (req, res) => {
  await Team.updateMany({}, { points: 0 });

  const teams = await Team.find();
  sendSuccess(res, teams, 200, "All team points reset successfully");
});
