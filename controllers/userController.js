import User from "../model/user.js";
import { sendSuccess, sendError } from "../utils/response.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const getAllUsers = asyncHandler(async (req, res) => {
  const users = await User.find();
  sendSuccess(res, users);
});

export const getUserById = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) return sendError(res, 404, "User not found");
  sendSuccess(res, user);
});

export const createUser = asyncHandler(async (req, res) => {
  const { name, lastName, university } = req.body;
  const user = new User({ name, lastName, university });
  const newUser = await user.save();
  sendSuccess(res, newUser, 201, "User created successfully");
});

export const updateUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) return sendError(res, 404, "User not found");

  const { name, lastName, university } = req.body;
  if (name) user.name = name;
  if (lastName) user.lastName = lastName;
  if (university) user.university = university;

  const updatedUser = await user.save();
  sendSuccess(res, updatedUser, 200, "User updated successfully");
});

export const deleteUser = asyncHandler(async (req, res) => {
  const user = await User.findByIdAndDelete(req.params.id);
  if (!user) return sendError(res, 404, "User not found");
  sendSuccess(res, user, 200, "User deleted successfully");
});
