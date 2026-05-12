import { useState, useEffect } from 'react';
import { orderAPI } from '../services/api';
import { Package, Clock, CheckCircle, Truck, XCircle } from 'lucide-react';

const statusIcons = { pending: Clock, processing: Package, shipped: Truck, delivered: CheckCircle, cancelled: XCircle };
const statusLabels = { pending: 'قيد الانتظار', processing: 'قيد المعالجة', shipped: 'تم الشحن', delivered: 'تم التوصيل', cancelled: 'ملغي' };
const statusColors = { pending: 'bg-yellow-100 text-yellow-700', processing: 'bg-blue-100 text-blue-700', shipped: 'bg-purple-100 text-purple-700', delivered: 'bg-green-100 text-green-700', cancelled: 'bg-red-100 text-red-700' };

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    orderAPI.getMyOrders().then((res) => { setOrders(res.data.orders || []); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="min-h-screen flex items-center justify-center"><div className="animate-spin rounded-full h-16 w-16 border-t-4 border-primary-500"></div></div>;

  return (
    <div className="min-h-screen bg-cream py-8">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-primary-800 mb-8">طلباتي</h1>
        {orders.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-md p-12 text-center"><Package size={64} className="mx-auto text-gray-300 mb-4" /><p className="text-gray-500 text-lg">لا توجد طلبات</p></div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => {
              const StatusIcon = statusIcons[order.status] || Clock;
              return (
                <div key={order._id} className="bg-white rounded-2xl shadow-md p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div><span className="text-sm text-gray-500">رقم الطلب:</span><span className="font-bold mr-2">#{order._id?.slice(-6)}</span></div>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1 ${statusColors[order.status]}`}><StatusIcon size={14} />{statusLabels[order.status]}</span>
                  </div>
                  <div className="space-y-2 mb-4">
                    {order.items?.map((item) => (
                      <div key={item._id} className="flex items-center gap-3"><div className="w-12 h-12 bg-primary-50 rounded-lg flex items-center justify-center text-lg">{item.image ? <img src={item.image} alt="" className="w-full h-full object-cover rounded-lg" /> : '🪑'}</div><div className="flex-1"><p className="font-medium text-sm">{item.name}</p><p className="text-sm text-gray-500">{item.quantity} x {item.price} ₪</p></div></div>
                    ))}
                  </div>
                  <div className="border-t pt-4 flex justify-between"><span className="font-bold">الإجمالي:</span><span className="font-bold text-primary-600">{order.totalAmount} ₪</span></div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Orders;