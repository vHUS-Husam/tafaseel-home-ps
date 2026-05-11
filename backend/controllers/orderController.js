import Order from '../models/Order.js';
import asyncHandler from 'express-async-handler';

export const createOrder = asyncHandler(async (req, res) => {
  const { items, shippingAddress, phone, notes, totalAmount, shippingCost } = req.body;

  const order = await Order.create({
    user: req.user.id,
    items,
    shippingAddress,
    phone,
    notes,
    totalAmount,
    shippingCost,
    status: 'pending',
  });

  res.status(201).json({ success: true, order });
});

export const getMyOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({ user: req.user.id }).sort({ createdAt: -1 });
  res.status(200).json({ success: true, orders });
});

export const getAllOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find()
    .populate('user', 'name email phone')
    .sort({ createdAt: -1 });
  res.status(200).json({ success: true, orders });
});

export const getOrder = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id).populate('user', 'name email phone');
  if (!order) {
    res.status(404);
    throw new Error('الطلب غير موجود');
  }
  res.status(200).json({ success: true, order });
});

export const updateOrderStatus = asyncHandler(async (req, res) => {
  const order = await Order.findByIdAndUpdate(
    req.params.id,
    { status: req.body.status },
    { new: true }
  );
  if (!order) {
    res.status(404);
    throw new Error('الطلب غير موجود');
  }
  res.status(200).json({ success: true, order });
});
