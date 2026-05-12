import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Award, Users, Truck, Shield } from 'lucide-react';
import { settingsAPI } from '../services/api';

const About = () => {
  const [settings, setSettings] = useState(null);
  useEffect(() => { settingsAPI.get().then((res) => setSettings(res.data.settings)); }, []);
  const s = settings || {};

  return (
    <div className="min-h-screen bg-cream">
      <div className="bg-gradient-to-br from-primary-800 to-primary-900 text-white py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl md:text-5xl font-bold mb-4">{s.aboutUs?.title || 'من نحن'}</motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-xl text-primary-200">{s.siteDescription || 'متجر أثاث فاخر'}</motion.p>
        </div>
      </div>
      <div className="max-w-4xl mx-auto px-4 py-16">
        <div className="bg-white rounded-3xl shadow-xl p-8 mb-12">
          <p className="text-lg text-gray-600 leading-relaxed">{s.aboutUs?.content || 'تفاصيل هوم هو متجر أثاث فاخر يقدم أجود أنواع الأثاث العصري والكلاسيكي في نابلس وفلسطين.'}</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[{ icon: Award, title: 'جودة عالية', desc: 'أثاث فاخر بمواصفات عالمية' }, { icon: Users, title: 'خدمة ممتازة', desc: 'فريق محترف لخدمتك' }, { icon: Truck, title: 'توصيل سريع', desc: 'لجميع مناطق الضفة' }, { icon: Shield, title: 'ضمان شامل', desc: 'على جميع منتجاتنا' }].map((item, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="bg-white rounded-2xl p-6 text-center shadow-md">
              <item.icon size={40} className="mx-auto mb-4 text-primary-600" />
              <h3 className="font-bold text-primary-800 mb-2">{item.title}</h3>
              <p className="text-gray-500 text-sm">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;