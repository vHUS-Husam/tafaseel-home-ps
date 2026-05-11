import Product from '../models/Product.js';
import asyncHandler from 'express-async-handler';

export const getProducts = asyncHandler(async (req, res) => {
  const { category, search, minPrice, maxPrice, sort, page = 1, limit = 12 } = req.query;

  const query = { isActive: true };

  if (category) query.category = category;
  if (search) query.name = { $regex: search, $options: 'i' };
  if (minPrice || maxPrice) {
    query.price = {};
    if (minPrice) query.price.$gte = Number(minPrice);
    if (maxPrice) query.price.$lte = Number(maxPrice);
  }

  const sortOption = {};
  if (sort === 'price-asc') sortOption.price = 1;
  else if (sort === 'price-desc') sortOption.price = -1;
  else if (sort === 'name') sortOption.name = 1;
  else sortOption.createdAt = -1;

  const products = await Product.find(query)
    .sort(sortOption)
    .limit(limit * 1)
    .skip((page - 1) * limit)
    .populate('category', 'name slug');

  const count = await Product.countDocuments(query);

  res.status(200).json({
    success: true,
    products,
    totalPages: Math.ceil(count / limit),
    currentPage: page,
    total: count,
  });
});

export const getProduct = asyncHandler(async (req, res) => {
  const product = await Product.findOne({ slug: req.params.slug }).populate('category', 'name slug');
  if (!product) {
    res.status(404);
    throw new Error('المنتج غير موجود');
  }
  res.status(200).json({ success: true, product });
});

export const getAdminProducts = asyncHandler(async (req, res) => {
  const products = await Product.find().populate('category', 'name').sort({ createdAt: -1 });
  res.status(200).json({ success: true, products });
});

export const createProduct = asyncHandler(async (req, res) => {
  const product = await Product.create(req.body);
  res.status(201).json({ success: true, product });
});

export const updateProduct = asyncHandler(async (req, res) => {
  const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!product) {
    res.status(404);
    throw new Error('المنتج غير موجود');
  }
  res.status(200).json({ success: true, product });
});

export const deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) {
    res.status(404);
    throw new Error('المنتج غير موجود');
  }
  await product.deleteOne();
  res.status(200).json({ success: true, message: 'تم حذف المنتج بنجاح' });
});
