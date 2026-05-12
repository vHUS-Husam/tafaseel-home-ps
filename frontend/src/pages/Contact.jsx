 
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import { messageAPI, settingsAPI } from '../services/api';
import toast from 'react-hot-toast';

const Contact = () => {
  const [settings, setSettings] = useState(null);
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [loading, setLoading] = useState(false);

  useEffect(() => { settingsAPI.get().then((res) => setSettings(res.data.settings)); }, []);
  const s = settings || {};

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.subject || !form.message) { toast.error('الرجاء إدخال جميع الحقول'); return; }
    setLoading(true);
    try { await messageAPI.create(form); toast.success('تم إرسال الرسالة!'); setForm({ name: '', email: '', phone: '', subject: '', message: '' }); }
    catch (error) { toast.error('خطأ'); } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-cream py-8">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-primary-800 mb-2">تواصل معنا</h1>
          <p className="text-gray-500 text-lg">نحن هنا لمساعدتك</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="bg-white rounded-3xl shadow-xl p-8">
            <h2 className="text-xl font-bold text-gray-800 mb-6">أرسل لنا رسالة</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div><label className="block text-sm font-medium text-gray-700 mb-2">الاسم *</label><input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input-field" /></div>
                <div><label className="block text-sm font-medium text-gray-700 mb-2">البريد *</label><input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="input-field" dir="ltr" /></div>
              </div>
              <div><label className="block text-sm font-medium text-gray-700 mb-2">الهاتف</label><input type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="input-field" /></div>
              <div><label className="block text-sm font-medium text-gray-700 mb-2">الموضوع *</label><input type="text" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} className="input-field" /></div>
              <div><label className="block text-sm font-medium text-gray-700 mb-2">الرسالة *</label><textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="input-field h-32" /></div>
              <button type="submit" disabled={loading} className="w-full btn-primary flex items-center justify-center gap-2 disabled:opacity-50"><Send size={18} /> {loading ? 'جاري الإرسال...' : 'إرسال'}</button>
            </form>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
            {[{ icon: MapPin, title: 'العنوان', value: s.address }, { icon: Phone, title: 'الهاتف', value: s.phone }, { icon: Mail, title: 'البريد', value: s.email }, { icon: Clock, title: 'ساعات العمل', value: s.workingHours?.saturday }].map((item, i) => (
              <div key={i} className="bg-white rounded-2xl shadow-md p-6 flex items-center gap-4">
                <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center text-primary-600"><item.icon size={24} /></div>
                <div><h3 className="font-bold text-gray-800">{item.title}</h3><p className="text-gray-600">{item.value}</p></div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;