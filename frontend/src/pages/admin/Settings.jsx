import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Save, Trash2, Plus, RefreshCw, Store, Phone, Mail, MapPin, DollarSign, Truck, Clock, Globe, Image } from 'lucide-react';
import { settingsAPI } from '../../services/api';
import toast from 'react-hot-toast';

const AdminSettings = () => {
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [activeTab, setActiveTab] = useState('general');

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const res = await settingsAPI.get();
      setSettings(res.data.settings);
    } catch (error) {
      toast.error('خطأ في تحميل الإعدادات');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await settingsAPI.update(settings);
      toast.success('تم حفظ الإعدادات بنجاح!');
    } catch (error) {
      toast.error('خطأ في حفظ الإعدادات');
    } finally {
      setSaving(false);
    }
  };

  const updateField = (field, value) => {
    setSettings({ ...settings, [field]: value });
  };

  const updateNestedField = (parent, field, value) => {
    setSettings({
      ...settings,
      [parent]: { ...settings[parent], [field]: value },
    });
  };

  const addSocialLink = (platform, url) => {
    setSettings({
      ...settings,
      socialMedia: { ...settings.socialMedia, [platform]: url },
    });
  };

  const removeSocialLink = (platform) => {
    const newSocial = { ...settings.socialMedia };
    delete newSocial[platform];
    setSettings({ ...settings, socialMedia: newSocial });
  };

  const addWorkingDay = (day, hours) => {
    setSettings({
      ...settings,
      workingHours: { ...settings.workingHours, [day]: hours },
    });
  };

  const removeWorkingDay = (day) => {
    const newHours = { ...settings.workingHours };
    delete newHours[day];
    setSettings({ ...settings, workingHours: newHours });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-primary-500"></div>
      </div>
    );
  }

  const s = settings || {};

  const tabs = [
    { id: 'general', label: 'عام', icon: Store },
    { id: 'contact', label: 'تواصل', icon: Phone },
    { id: 'shipping', label: 'شحن', icon: Truck },
    { id: 'hours', label: 'ساعات العمل', icon: Clock },
    { id: 'social', label: 'سوشيال', icon: Globe },
    { id: 'appearance', label: 'مظهر', icon: Image },
  ];

  const days = [
    { key: 'saturday', label: 'السبت' },
    { key: 'sunday', label: 'الأحد' },
    { key: 'monday', label: 'الإثنين' },
    { key: 'tuesday', label: 'الثلاثاء' },
    { key: 'wednesday', label: 'الأربعاء' },
    { key: 'thursday', label: 'الخميس' },
    { key: 'friday', label: 'الجمعة' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-gray-800">إعدادات الموقع</h1>
          <button
            onClick={handleSave}
            disabled={saving}
            className="btn-primary flex items-center gap-2 disabled:opacity-50"
          >
            {saving ? <RefreshCw size={18} className="animate-spin" /> : <Save size={18} />}
            {saving ? 'جاري الحفظ...' : 'حفظ الإعدادات'}
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-colors ${
                activeTab === tab.id
                  ? 'bg-primary-500 text-white'
                  : 'bg-white text-gray-600 hover:bg-primary-50'
              }`}
            >
              <tab.icon size={18} />
              {tab.label}
            </button>
          ))}
        </div>

        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-md p-6"
        >
          {/* General Tab */}
          {activeTab === 'general' && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-gray-800 mb-4">إعدادات عامة</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">اسم المتجر</label>
                  <input
                    type="text"
                    value={s.siteName || ''}
                    onChange={(e) => updateField('siteName', e.target.value)}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">العملة</label>
                  <input
                    type="text"
                    value={s.currency || ''}
                    onChange={(e) => updateField('currency', e.target.value)}
                    className="input-field"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">وصف المتجر</label>
                  <textarea
                    value={s.siteDescription || ''}
                    onChange={(e) => updateField('siteDescription', e.target.value)}
                    className="input-field h-24"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Contact Tab */}
          {activeTab === 'contact' && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-gray-800 mb-4">معلومات التواصل</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">البريد الإلكتروني</label>
                  <input
                    type="email"
                    value={s.email || ''}
                    onChange={(e) => updateField('email', e.target.value)}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">رقم الهاتف</label>
                  <input
                    type="text"
                    value={s.phone || ''}
                    onChange={(e) => updateField('phone', e.target.value)}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">واتساب</label>
                  <input
                    type="text"
                    value={s.whatsapp || ''}
                    onChange={(e) => updateField('whatsapp', e.target.value)}
                    className="input-field"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">العنوان</label>
                  <input
                    type="text"
                    value={s.address || ''}
                    onChange={(e) => updateField('address', e.target.value)}
                    className="input-field"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Shipping Tab */}
          {activeTab === 'shipping' && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-gray-800 mb-4">إعدادات الشحن</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">تكلفة الشحن (₪)</label>
                  <input
                    type="number"
                    value={s.shippingCost || 0}
                    onChange={(e) => updateField('shippingCost', Number(e.target.value))}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">حد الشحن المجاني (₪)</label>
                  <input
                    type="number"
                    value={s.freeShippingThreshold || 0}
                    onChange={(e) => updateField('freeShippingThreshold', Number(e.target.value))}
                    className="input-field"
                  />
                </div>
              </div>
              <div className="mt-4 p-4 bg-primary-50 rounded-xl">
                <p className="text-sm text-primary-700">
                  💡 <strong>ملاحظة:</strong> اجعل "حد الشحن المجاني" = 0 إذا ما بدك شحن مجاني
                </p>
              </div>
            </div>
          )}

          {/* Working Hours Tab */}
          {activeTab === 'hours' && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-gray-800 mb-4">ساعات العمل</h2>
              <div className="space-y-3">
                {days.map((day) => (
                  <div key={day.key} className="flex items-center gap-4">
                    <span className="w-24 font-medium text-gray-700">{day.label}</span>
                    <input
                      type="text"
                      value={s.workingHours?.[day.key] || ''}
                      onChange={(e) => updateNestedField('workingHours', day.key, e.target.value)}
                      className="input-field flex-1"
                      placeholder="مثال: 9:00 ص - 8:00 م"
                    />
                    <button
                      onClick={() => removeWorkingDay(day.key)}
                      className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Social Media Tab */}
          {activeTab === 'social' && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-gray-800 mb-4">روابط التواصل الاجتماعي</h2>
              <div className="space-y-3">
                {Object.entries(s.socialMedia || {}).map(([platform, url]) => (
                  <div key={platform} className="flex items-center gap-4">
                    <span className="w-24 font-medium text-gray-700 capitalize">{platform}</span>
                    <input
                      type="text"
                      value={url || ''}
                      onChange={(e) => addSocialLink(platform, e.target.value)}
                      className="input-field flex-1"
                      placeholder="رابط..."
                    />
                    <button
                      onClick={() => removeSocialLink(platform)}
                      className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                ))}
              </div>
              <div className="mt-4">
                <p className="text-sm text-gray-500 mb-2">أضف منصة جديدة:</p>
                <div className="flex gap-2">
                  <input
                    type="text"
                    id="newSocialName"
                    className="input-field w-32"
                    placeholder="الاسم"
                  />
                  <input
                    type="text"
                    id="newSocialUrl"
                    className="input-field flex-1"
                    placeholder="الرابط"
                  />
                  <button
                    onClick={() => {
                      const name = document.getElementById('newSocialName').value;
                      const url = document.getElementById('newSocialUrl').value;
                      if (name && url) {
                        addSocialLink(name, url);
                        document.getElementById('newSocialName').value = '';
                        document.getElementById('newSocialUrl').value = '';
                      }
                    }}
                    className="btn-primary flex items-center gap-1"
                  >
                    <Plus size={16} /> إضافة
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Appearance Tab */}
          {activeTab === 'appearance' && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-gray-800 mb-4">مظهر الموقع</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">عنوان الصفحة الرئيسية</label>
                  <input
                    type="text"
                    value={s.homePage?.heroTitle || ''}
                    onChange={(e) => updateNestedField('homePage', 'heroTitle', e.target.value)}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">عنوان "من نحن"</label>
                  <input
                    type="text"
                    value={s.aboutUs?.title || ''}
                    onChange={(e) => updateNestedField('aboutUs', 'title', e.target.value)}
                    className="input-field"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">وصف "من نحن"</label>
                  <textarea
                    value={s.aboutUs?.content || ''}
                    onChange={(e) => updateNestedField('aboutUs', 'content', e.target.value)}
                    className="input-field h-24"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">وصف الفوتر</label>
                  <textarea
                    value={s.footer?.description || ''}
                    onChange={(e) => updateNestedField('footer', 'description', e.target.value)}
                    className="input-field h-24"
                  />
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default AdminSettings;
