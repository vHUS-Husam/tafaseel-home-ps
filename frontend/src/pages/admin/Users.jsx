import { useState, useEffect } from 'react';
import { userAPI } from '../../services/api';
import { Users, UserCheck, UserX } from 'lucide-react';
import toast from 'react-hot-toast';

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    userAPI.getAll().then((res) => { setUsers(res.data.users || []); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  const toggleStatus = async (id) => {
    try { await userAPI.toggleStatus(id); toast.success('تم التحديث'); setUsers(users.map((u) => u._id === id ? { ...u, isActive: !u.isActive } : u)); }
    catch (error) { toast.error('خطأ'); }
  };

  const changeRole = async (id, role) => {
    try { await userAPI.updateRole(id, { role }); toast.success('تم التحديث'); setUsers(users.map((u) => u._id === id ? { ...u, role } : u)); }
    catch (error) { toast.error('خطأ'); }
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center"><div className="animate-spin rounded-full h-16 w-16 border-t-4 border-primary-500"></div></div>;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">المستخدمين</h1>
        <div className="bg-white rounded-2xl shadow-md overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-right text-sm font-medium text-gray-500">المستخدم</th>
                <th className="px-6 py-4 text-right text-sm font-medium text-gray-500">البريد</th>
                <th className="px-6 py-4 text-right text-sm font-medium text-gray-500">الدور</th>
                <th className="px-6 py-4 text-right text-sm font-medium text-gray-500">الحالة</th>
                <th className="px-6 py-4 text-right text-sm font-medium text-gray-500">إجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {users.map((user) => (
                <tr key={user._id}>
                  <td className="px-6 py-4 font-medium">{user.name}</td>
                  <td className="px-6 py-4">{user.email}</td>
                  <td className="px-6 py-4">
                    <select value={user.role} onChange={(e) => changeRole(user._id, e.target.value)} className="input-field py-1 text-sm">
                      <option value="user">مستخدم</option>
                      <option value="staff">موظف</option>
                      <option value="admin">مدير</option>
                    </select>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-xs ${user.isActive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                      {user.isActive ? 'نشط' : 'معطل'}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button onClick={() => toggleStatus(user._id)} className="p-2 text-gray-500 hover:bg-gray-100 rounded-lg">
                      {user.isActive ? <UserX size={16} /> : <UserCheck size={16} />}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminUsers;