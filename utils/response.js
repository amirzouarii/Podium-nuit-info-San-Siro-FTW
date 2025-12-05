// Unified response formatter for consistency
export const sendSuccess = (res, data, statusCode = 200, message = null) => {
  const response = { data };
  if (message) response.message = message;
  res.status(statusCode).json(response);
};

export const sendError = (res, statusCode = 500, message = "An error occurred") => {
  res.status(statusCode).json({ error: message });
};
