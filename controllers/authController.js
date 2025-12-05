import jwt from "jsonwebtoken";
import { sendSuccess, sendError } from "../utils/response.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const JWT_SECRET =
  process.env.JWT_SECRET || "your-secret-key-change-in-production";
const TOKEN_EXPIRY = process.env.TOKEN_EXPIRY || "24h"; // Default 24 hours

/**
 * Admin login endpoint
 * Validates credentials and returns a JWT token
 */
export const login = asyncHandler(async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return sendError(res, 400, "Username and password are required");
  }

  const adminUser = process.env.ADMINUSER;
  const adminPassword = process.env.ADMINPASSWORD;

  // Validate credentials
  if (username !== adminUser || password !== adminPassword) {
    return sendError(res, 401, "Invalid username or password");
  }

  // Generate JWT token
  const token = jwt.sign(
    {
      username: adminUser,
      role: "admin",
    },
    JWT_SECRET,
    { expiresIn: TOKEN_EXPIRY }
  );

  sendSuccess(
    res,
    {
      token,
      expiresIn: TOKEN_EXPIRY,
      type: "Bearer",
    },
    200,
    "Login successful"
  );
});
