import Message from '../models/Message.js';
import asyncHandler from 'express-async-handler';

export const createMessage = asyncHandler(async (req, res) => {
  const message = await Message.create(req.body);
  res.status(201).json({ success: true, message: 'تم إرسال الرسالة بنجاح', data: message });
});

export const getMessages = asyncHandler(async (req, res) => {
  const messages = await Message.find().sort({ createdAt: -1 });
  res.status(200).json({ success: true, messages });
});

export const getMessage = asyncHandler(async (req, res) => {
  const message = await Message.findById(req.params.id);
  if (!message) {
    res.status(404);
    throw new Error('الرسالة غير موجودة');
  }
  message.isRead = true;
  await message.save();
  res.status(200).json({ success: true, message: message });
});

export const deleteMessage = asyncHandler(async (req, res) => {
  await Message.findByIdAndDelete(req.params.id);
  res.status(200).json({ success: true, message: 'تم حذف الرسالة' });
});
