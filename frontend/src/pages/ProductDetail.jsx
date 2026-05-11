import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingCart, Heart, Share2, Star, ArrowRight, Minus, Plus } from 'lucide-react';
import { productAPI, reviewAPI } from '../services/api';
import toast from 'react-hot-toast';

const ProductDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProduct();
  }, [slug]);

  const fetchProduct = async () => {
    setLoading(true);
    try {
      const res = await productAPI.getOne(slug);
      setProduct(res.data.product);
      const reviewsRes = await reviewAPI.getProductReviews(res.data.product._id);
      setReviews(reviewsRes.data.reviews || []);
    } catch (error) {
      toast.error('المنتج غير موجود');
      navigate('/products');
    } finally {
      setLoading(false);
    }
  };

  const addToCart = () => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const existing = cart.find((item) => item._id === product._id);
    if (existing) {
      existing.quantity += quantity;
    } else {
      cart.push({ ...product, quantity });
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    toast.success('تمت الإضافة للسلة!');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-primary-500"></div>
      </div>
    );
  }

  if (!product) return null;

  return (
    <div className="min-h-screen bg-cream py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-8">
            {/* Images */}
            <div>
              <div className="aspect-square bg-primary-50 rounded-2xl overflow-hidden mb-4">
                {product.images?.[selectedImage] ? (
                  <img src={product.images[selectedImage]} alt={product.name} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-8xl">🪑</div>
                )}
              </div>
              {product.images?.length > 1 && (
                <div className="flex gap-2">
                  {product.images.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedImage(i)}
                      className={`w-20 h-20 rounded-xl overflow-hidden border-2 ${selectedImage === i ? 'border-primary-500' : 'border-gray-200'}`}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Info */}
            <div className="flex flex-col">
              <h1 className="text-3xl font-bold text-primary-800 mb-4">{product.name}</h1>
              <div className="flex items-center gap-2 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={20} className={i < Math.round(product.rating || 0) ? 'text-gold-400 fill-gold-400' : 'text-gray-300'} />
                ))}
                <span className="text-gray-500">({reviews.length} تقييم)</span>
              </div>

              <div className="flex items-center gap-4 mb-6">
                <span className="text-3xl font-bold text-primary-600">{product.price} ₪</span>
                {product.comparePrice > 0 && (
                  <span className="text-xl text-gray-400 line-through">{product.comparePrice} ₪</span>
                )}
              </div>

              <p className="text-gray-600 mb-6 leading-relaxed">{product.description}</p>

              {product.colors?.length > 0 && (
                <div className="mb-4">
                  <span className="font-medium text-gray-700">الألوان:</span>
                  <div className="flex gap-2 mt-2">
                    {product.colors.map((color) => (
                      <span key={color} className="px-3 py-1 bg-primary-50 rounded-lg text-sm">{color}</span>
                    ))}
                  </div>
                </div>
              )}

              {product.dimensions && (
                <div className="mb-4">
                  <span className="font-medium text-gray-700">الأبعاد:</span> {product.dimensions}
                </div>
              )}

              <div className="flex items-center gap-4 mb-6">
                <span className="font-medium text-gray-700">الكمية:</span>
                <div className="flex items-center gap-2">
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center hover:bg-primary-200">
                    <Minus size={18} />
                  </button>
                  <span className="w-12 text-center font-bold text-lg">{quantity}</span>
                  <button onClick={() => setQuantity(quantity + 1)} className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center hover:bg-primary-200">
                    <Plus size={18} />
                  </button>
                </div>
              </div>

              <div className="flex gap-3 mt-auto">
                <button onClick={addToCart} className="flex-1 btn-primary flex items-center justify-center gap-2">
                  <ShoppingCart size={20} />
                  أضف للسلة
                </button>
                <button className="p-3 border-2 border-gray-200 rounded-lg hover:border-red-300 hover:bg-red-50 transition-colors">
                  <Heart size={20} className="text-gray-400" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
