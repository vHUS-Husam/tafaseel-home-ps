import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { MapPin, Phone, FileText, CreditCard } from 'lucide-react';
import { orderAPI, settingsAPI } from '../services/api';
import toast from 'react-hot-toast';

const Checkout = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [cart, setCart] = useState([]);
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ 
    shippingAddress: user?.address || '', 
    phone: user?.phone || '', 
    notes: '' 
  });

  useEffect(() => {
    setCart(JSON.parse(localStorage.getItem('cart') || '[]'));
    settingsAPI.get().then((res) => setSettings(res.data.settings));
  }, []);

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = settings && total >= settings.freeShippingThreshold ? 0 : (settings?.shippingCost || 75);
  const grandTotal = total + shipping;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.shippingAddress || !form.phone) {
      toast.error('الرجاء إدخال العنوان ورقم الهاتف');
      return;
    }
    setLoading(true);
    try {
      await orderAPI.create({
        items: cart.map((item) => ({ 
          product: item._id, 
          name: item.name, 
          image: item.images?.[0], 
          price: item.price, 
          quantity: item.quantity 
        })),
        shippingAddress: form.shippingAddress,
        phone: form.phone,
        notes: form.notes,
        totalAmount: grandTotal,
        shippingCost: shipping,
      });
      localStorage.removeItem('cart');
      toast.success('تم إرسال الطلب بنجاح!');
      navigate('/orders');
    } catch (error) {
      toast.error(error.response?.data?.message || 'خطأ في إرسال الطلب');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-cream py-8">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="section-title mb-8">إتمام الطلب</h1>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-md p-6 space-y-4">
            <h2 className="text-lg font-bold text-gray-800">معلومات التوصيل</h2>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">عنوان التوصيل</label>
              <div className="relative">
                <MapPin size={18} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input type="text" value={form.shippingAddress} onChange={(e) => setForm({ ...form, shippingAddress: e.target.value })} className="input-field pr-10" placeholder="العنوان الكامل" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">رقم الهاتف</label>
              <div className="relative">
                <Phone size={18} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="input-field pr-10" placeholder="05xxxxxxxx" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">ملاحظات (اختياري)</label>
              <div className="relative">
                <FileText size={18} className="absolute right-3 top-3 text-gray-400" />
                <textarea value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} className="input-field pr-10 h-24" placeholder="أي ملاحظات خاصة بالطلب..." />
              </div>
            </div>
            <button type="submit" disabled={loading} className="w-full btn-primary flex items-center justify-center gap-2 disabled:opacity-50">
              <CreditCard size={18} />
              {loading ? 'جاري الإرسال...' : 'تأكيد الطلب'}
            </button>
          </form>
          <div className="bg-white rounded-2xl shadow-md p-6">
            <h2 className="text-lg font-bold text-gray-800 mb-4">ملخص الطلب</h2>
            <div className="space-y-3 mb-4">
              {cart.map((item) => (
                <div key={item._id} className="flex justify-between text-sm">
                  <span>{item.name} x{item.quantity}</span>
                  <span className="font-medium">{item.price * item.quantity} ₪</span>
                </div>
              ))}
            </div>
            <div className="border-t pt-4 space-y-2">
              <div className="flex justify-between"><span>المجموع:</span><span>{total} ₪</span></div>
              <div className="flex justify-between"><span>الشحن:</span><span className={shipping === 0 ? 'text-green-600 font-bold' : ''}>{shipping === 0 ? 'مجاني' : `${shipping} ₪`}</span></div>
              <div className="flex justify-between text-lg font-bold border-t pt-2"><span>الإجمالي:</span><span className="text-primary-600">{grandTotal} ₪</span></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;