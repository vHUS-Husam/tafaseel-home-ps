import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, Facebook, Instagram, MessageCircle } from 'lucide-react';
import { settingsAPI } from '../services/api';

const Footer = () => {
  const [settings, setSettings] = useState(null);

  useEffect(() => {
    settingsAPI.get().then((res) => setSettings(res.data.settings)).catch(() => {});
  }, []);

  const s = settings || {};

  return (
    <footer className="bg-primary-900 text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-primary-400 rounded-lg flex items-center justify-center">
                <span className="text-primary-900 font-bold text-lg">ت</span>
              </div>
              <span className="text-xl font-bold">تفاصيل هوم</span>
            </div>
            <p className="text-primary-200 text-sm leading-relaxed">
              {s.siteDescription || 'متجر أثاث فاخر في نابلس - فلسطين. نقدم أجود أنواع الأثاث العصري والكلاسيكي بأسعار تنافسية.'}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-primary-100">روابط سريعة</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-primary-200 hover:text-white transition-colors">الرئيسية</Link></li>
              <li><Link to="/products" className="text-primary-200 hover:text-white transition-colors">المنتجات</Link></li>
              <li><Link to="/about" className="text-primary-200 hover:text-white transition-colors">من نحن</Link></li>
              <li><Link to="/contact" className="text-primary-200 hover:text-white transition-colors">تواصل معنا</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-primary-100">معلومات التواصل</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <MapPin size={18} className="text-primary-400 mt-0.5 shrink-0" />
                <span className="text-primary-200 text-sm">{s.address || 'فلسطين - نابلس - شارع القدس'}</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={18} className="text-primary-400 shrink-0" />
                <span className="text-primary-200 text-sm" dir="ltr">{s.phone || '0568850800'}</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={18} className="text-primary-400 shrink-0" />
                <span className="text-primary-200 text-sm">{s.email || 'info@tafasel.ps'}</span>
              </li>
              <li className="flex items-center gap-2">
                <Clock size={18} className="text-primary-400 shrink-0" />
                <span className="text-primary-200 text-sm">{s.workingHours?.saturday || '10:00 ص - 11:00 م'}</span>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-primary-100">تابعنا</h3>
            <div className="flex gap-3">
              {s.socialMedia?.facebook && (
                <a href={s.socialMedia.facebook} target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-primary-800 rounded-lg flex items-center justify-center hover:bg-primary-700 transition-colors">
                  <Facebook size={20} />
                </a>
              )}
              {s.socialMedia?.instagram && (
                <a href={s.socialMedia.instagram} target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-primary-800 rounded-lg flex items-center justify-center hover:bg-primary-700 transition-colors">
                  <Instagram size={20} />
                </a>
              )}
              {s.socialMedia?.whatsapp && (
                <a href={s.socialMedia.whatsapp} target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-primary-800 rounded-lg flex items-center justify-center hover:bg-primary-700 transition-colors">
                  <MessageCircle size={20} />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-primary-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <p className="text-center text-primary-300 text-sm">
            © {new Date().getFullYear()} تفاصيل هوم. جميع الحقوق محفوظة.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
