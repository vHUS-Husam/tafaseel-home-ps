import { useState, useEffect } from 'react';
import { messageAPI } from '../../services/api';
import { Mail, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';

const AdminMessages = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    messageAPI.getAll().then((res) => { setMessages(res.data.messages || []); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('هل أنت متأكد؟')) return;
    try { await messageAPI.delete(id); toast.success('تم الحذف'); setMessages(messages.filter((m) => m._id !== id)); }
    catch (error) { toast.error('خطأ'); }
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center"><div className="animate-spin rounded-full h-16 w-16 border-t-4 border-primary-500"></div></div>;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">الرسائل</h1>
        <div className="space-y-4">
          {messages.map((msg) => (
            <div key={msg._id} className={`bg-white rounded-2xl shadow-md p-6 ${!msg.isRead ? 'border-r-4 border-primary-500' : ''}`}>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                    <Mail size={18} className="text-primary-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800">{msg.name}</h3>
                    <p className="text-sm text-gray-500">{msg.email}</p>
                  </div>
                </div>
                <button onClick={() => handleDelete(msg._id)} className="p-2 text-red-500 hover:bg-red-50 rounded-lg">
                  <Trash2 size={18} />
                </button>
              </div>
              <h4 className="font-medium text-primary-700 mb-2">{msg.subject}</h4>
              <p className="text-gray-600">{msg.message}</p>
              <p className="text-xs text-gray-400 mt-3">{new Date(msg.createdAt).toLocaleDateString('ar-SA')}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminMessages;