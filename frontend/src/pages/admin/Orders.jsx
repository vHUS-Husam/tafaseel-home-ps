import { useState, useEffect } from 'react';
import { orderAPI } from '../../services/api';
import { Package, Clock, CheckCircle, Truck, XCircle } from 'lucide-react';
import toast from 'react-hot-toast';

const statusOptions = [
  { value: 'pending', label: 'قيد الانتظار', color: 'bg-yellow-100 text-yellow-700' },
  { value: 'processing', label: 'قيد المعالجة', color: 'bg-blue-100 text-blue-700' },
  { value: 'shipped', label: 'تم الشحن', color: 'bg-purple-100 text-purple-700' },
  { value: 'delivered', label: 'تم التوصيل', color: 'bg-green-100 text-green-700' },
  { value: 'cancelled', label: 'ملغي', color: 'bg-red-100 text-red-700' },
];

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    orderAPI.getAll().then((res) => { setOrders(res.data.orders || []); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  const updateStatus = async (id, status) => {
    try { await orderAPI.updateStatus(id, { status }); toast.success('تم التحديث'); setOrders(orders.map((o) => o._id === id ? { ...o, status } : o)); }
    catch (error) { toast.error('خطأ في التحديث'); }
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center"><div className="animate-spin rounded-full h-16 w-16 border-t-4 border-primary-500"></div></div>;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">الطلبات</h1>
        <div className="bg-white rounded-2xl shadow-md overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-right text-sm font-medium text-gray-500">رقم الطلب</th>
                <th className="px-6 py-4 text-right text-sm font-medium text-gray-500">العميل</th>
                <th className="px-6 py-4 text-right text-sm font-medium text-gray-500">المبلغ</th>
                <th className="px-6 py-4 text-right text-sm font-medium text-gray-500">الحالة</th>
                <th className="px-6 py-4 text-right text-sm font-medium text-gray-500">التاريخ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {orders.map((order) => (
                <tr key={order._id}>
                  <td className="px-6 py-4 font-medium">#{order._id?.slice(-6)}</td>
                  <td className="px-6 py-4">{order.user?.name || 'غير معروف'}</td>
                  <td className="px-6 py-4 font-bold">{order.totalAmount} ₪</td>
                  <td className="px-6 py-4">
                    <select value={order.status} onChange={(e) => updateStatus(order._id, e.target.value)} className="input-field py-1 text-sm">
                      {statusOptions.map((opt) => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
                    </select>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">{new Date(order.createdAt).toLocaleDateString('ar-SA')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminOrders;