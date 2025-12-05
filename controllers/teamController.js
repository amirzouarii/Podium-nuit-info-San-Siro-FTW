import Team from "../model/team.js";
import { sendSuccess, sendError } from "../utils/response.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { getIO } from "../config/socket.js";

export const getAllTeams = asyncHandler(async (req, res) => {
  const teams = await Team.find().populate("members").populate("leader");
  sendSuccess(res, teams);
});

export const getTeamById = asyncHandler(async (req, res) => {
  const team = await Team.findById(req.params.id)
    .populate("members")
    .populate("leader");
  if (!team) return sendError(res, 404, "Team not found");
  sendSuccess(res, team);
});

export const createTeam = asyncHandler(async (req, res) => {
  const { title, members = [], leader, points = 0, victories = 0, membersCount } = req.body;
  const team = new Team({ title, members, leader, points, victories });
  // Set memberCount if provided, otherwise derive from members array
  if (typeof membersCount === 'number') {
    team.memberCount = membersCount;
  } else if (Array.isArray(members)) {
    team.memberCount = members.length;
  }
  const newTeam = await team.save();

  // Emit team creation event to all connected clients
  const io = getIO();
  if (io) {
    io.emit("teamCreated", {
      teamId: newTeam._id,
      title: newTeam.title,
      members: newTeam.members,
      leader: newTeam.leader,
      points: newTeam.points,
      victories: newTeam.victories,
      timestamp: new Date(),
    });
  }

  sendSuccess(res, newTeam, 201, "Team created successfully");
});

export const updateTeam = asyncHandler(async (req, res) => {
  console.log(`[DEBUG] PUT /api/team/${req.params.id} - Received body:`, req.body);

  const team = await Team.findById(req.params.id);
  if (!team) {
    console.log(`[DEBUG] Team ${req.params.id} not found`);
    return sendError(res, 404, "Team not found");
  }

  const { title, members, leader, points, victories, membersCount } = req.body;
  console.log(`[DEBUG] Updating team with values - title: ${title}, points: ${points}, victories: ${victories}, membersCount: ${membersCount}`);

  if (title) team.title = title;
  // If API sends an array of members, replace it. If it sends membersCount (number), update memberCount.
  if (Array.isArray(members)) team.members = members;
  if (membersCount !== undefined && typeof membersCount === 'number') team.memberCount = membersCount;
  if (leader) team.leader = leader;
  if (points !== undefined) team.points = points;
  if (victories !== undefined) team.victories = victories;

  const updatedTeam = await team.save();
  console.log(`[DEBUG] Team ${updatedTeam._id} saved - new points:`, updatedTeam.points);

  // Emit team update event to all connected clients
  const io = getIO();
  if (io) {
    io.emit("teamUpdated", {
      teamId: updatedTeam._id,
      title: updatedTeam.title,
      members: updatedTeam.members,
      leader: updatedTeam.leader,
      points: updatedTeam.points,
      victories: updatedTeam.victories,
      timestamp: new Date(),
    });
  }

  sendSuccess(res, updatedTeam, 200, "Team updated successfully");
});

export const deleteTeam = asyncHandler(async (req, res) => {
  const team = await Team.findByIdAndDelete(req.params.id);
  if (!team) return sendError(res, 404, "Team not found");

  // Emit team deletion event to all connected clients
  const io = getIO();
  if (io) {
    io.emit("teamDeleted", {
      teamId: team._id,
      title: team.title,
      timestamp: new Date(),
    });
  }

  sendSuccess(res, team, 200, "Team deleted successfully");
});
