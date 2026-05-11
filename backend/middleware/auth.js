import jwt from 'jsonwebtoken';
import asyncHandler from 'express-async-handler';
import User from '../models/User.js';

export const protect = asyncHandler(async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    res.status(401);
    throw new Error('غير مصرح، لا يوجد توكن');
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(decoded.id);

    if (!req.user) {
      res.status(401);
      throw new Error('المستخدم غير موجود');
    }

    if (!req.user.isActive) {
      res.status(401);
      throw new Error('الحساب معطل');
    }

    next();
  } catch (error) {
    res.status(401);
    throw new Error('غير مصرح، توكن غير صالح');
  }
});

export const adminOnly = asyncHandler(async (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    next();
  } else {
    res.status(403);
    throw new Error('غير مصرح، يجب أن تكون مدير');
  }
});

export const staffAndAbove = asyncHandler(async (req, res, next) => {
  if (req.user && (req.user.role === 'admin' || req.user.role === 'staff')) {
    next();
  } else {
    res.status(403);
    throw new Error('غير مصرح، يجب أن تكون موظف أو مدير');
  }
});
