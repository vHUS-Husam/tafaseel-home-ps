import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingCart } from 'lucide-react';
import toast from 'react-hot-toast';

const Cart = () => {
  const [cart, setCart] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    setCart(JSON.parse(localStorage.getItem('cart') || '[]'));
  }, []);

  const updateQuantity = (id, qty) => {
    if (qty < 1) return;
    const newCart = cart.map((item) => item._id === id ? { ...item, quantity: qty } : item);
    setCart(newCart);
    localStorage.setItem('cart', JSON.stringify(newCart));
  };

  const removeItem = (id) => {
    const newCart = cart.filter((item) => item._id !== id);
    setCart(newCart);
    localStorage.setItem('cart', JSON.stringify(newCart));
    toast.success('تم الحذف من السلة');
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="min-h-screen bg-cream py-8">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-primary-800 mb-8">سلة المشتريات</h1>
        {cart.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-md p-12 text-center">
            <ShoppingCart size={64} className="mx-auto text-gray-300 mb-4" />
            <p className="text-gray-500 text-lg">السلة فارغة</p>
            <Link to="/products" className="btn-primary mt-4 inline-block">تسوق الآن</Link>
          </div>
        ) : (
          <div className="space-y-4">
            {cart.map((item) => (
              <div key={item._id} className="bg-white rounded-2xl shadow-md p-4 flex items-center gap-4">
                <div className="w-20 h-20 bg-primary-50 rounded-xl flex items-center justify-center text-2xl">
                  {item.images?.[0] ? <img src={item.images[0]} alt="" className="w-full h-full object-cover rounded-xl" /> : '🪑'}
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-primary-800">{item.name}</h3>
                  <p className="text-primary-600 font-bold">{item.price} ₪</p>
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={() => updateQuantity(item._id, item.quantity - 1)} className="w-8 h-8 bg-primary-100 rounded-lg flex items-center justify-center"><Minus size={14} /></button>
                  <span className="w-8 text-center font-bold">{item.quantity}</span>
                  <button onClick={() => updateQuantity(item._id, item.quantity + 1)} className="w-8 h-8 bg-primary-100 rounded-lg flex items-center justify-center"><Plus size={14} /></button>
                </div>
                <button onClick={() => removeItem(item._id)} className="p-2 text-red-500 hover:bg-red-50 rounded-lg"><Trash2 size={18} /></button>
              </div>
            ))}
            <div className="bg-white rounded-2xl shadow-md p-6">
              <div className="flex justify-between items-center mb-4">
                <span className="text-lg font-bold">الإجمالي:</span>
                <span className="text-2xl font-bold text-primary-600">{total} ₪</span>
              </div>
              <button onClick={() => navigate('/checkout')} className="w-full btn-primary">إتمام الطلب</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;