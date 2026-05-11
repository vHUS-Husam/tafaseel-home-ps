import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Users, Package, ShoppingBag, MessageSquare, TrendingUp, DollarSign, Clock } from 'lucide-react';
import { dashboardAPI } from '../../services/api';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    dashboardAPI.getStats()
      .then((res) => setStats(res.data.stats))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const statCards = [
    { title: 'إجمالي المستخدمين', value: stats?.totalUsers || 0, icon: Users, color: 'bg-blue-500' },
    { title: 'إجمالي المنتجات', value: stats?.totalProducts || 0, icon: Package, color: 'bg-green-500' },
    { title: 'إجمالي الطلبات', value: stats?.totalOrders || 0, icon: ShoppingBag, color: 'bg-purple-500' },
    { title: 'طلبات قيد الانتظار', value: stats?.pendingOrders || 0, icon: Clock, color: 'bg-orange-500' },
    { title: 'طلبات اليوم', value: stats?.todayOrders || 0, icon: TrendingUp, color: 'bg-red-500' },
    { title: 'رسائل جديدة', value: stats?.totalMessages || 0, icon: MessageSquare, color: 'bg-teal-500' },
  ];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-primary-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">لوحة التحكم</h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {statCards.map((stat, i) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-2xl shadow-md p-6"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-500 text-sm">{stat.title}</p>
                  <p className="text-3xl font-bold text-gray-800 mt-1">{stat.value}</p>
                </div>
                <div className={`w-12 h-12 ${stat.color} rounded-xl flex items-center justify-center text-white`}>
                  <stat.icon size={24} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { name: 'المنتجات', path: '/admin/products', icon: Package, color: 'bg-green-500' },
            { name: 'الطلبات', path: '/admin/orders', icon: ShoppingBag, color: 'bg-purple-500' },
            { name: 'المستخدمين', path: '/admin/users', icon: Users, color: 'bg-blue-500' },
            { name: 'الإعدادات', path: '/admin/settings', icon: DollarSign, color: 'bg-orange-500' },
            { name: 'الرسائل', path: '/admin/messages', icon: MessageSquare, color: 'bg-teal-500' },
          ].map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow flex items-center gap-4"
            >
              <div className={`w-10 h-10 ${link.color} rounded-lg flex items-center justify-center text-white`}>
                <link.icon size={20} />
              </div>
              <span className="font-bold text-gray-800">{link.name}</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
