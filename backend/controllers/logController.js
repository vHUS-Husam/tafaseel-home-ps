import asyncHandler from 'express-async-handler';

export const getLogs = asyncHandler(async (req, res) => {
  res.status(200).json({ success: true, logs: [] });
});
