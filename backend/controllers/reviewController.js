import Review from '../models/Review.js';
import Product from '../models/Product.js';
import asyncHandler from 'express-async-handler';

export const createReview = asyncHandler(async (req, res) => {
  const { product, rating, comment } = req.body;

  const review = await Review.create({
    user: req.user.id,
    product,
    rating,
    comment,
  });

  // Update product rating
  const reviews = await Review.find({ product });
  const avgRating = reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length;
  await Product.findByIdAndUpdate(product, { rating: avgRating, reviewCount: reviews.length });

  res.status(201).json({ success: true, review });
});

export const getProductReviews = asyncHandler(async (req, res) => {
  const reviews = await Review.find({ product: req.params.productId })
    .populate('user', 'name')
    .sort({ createdAt: -1 });
  res.status(200).json({ success: true, reviews });
});

export const deleteReview = asyncHandler(async (req, res) => {
  await Review.findByIdAndDelete(req.params.id);
  res.status(200).json({ success: true, message: 'تم حذف التقييم' });
});
