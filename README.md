# تفاصيل هوم - Tafaseel Home

متجر أثاث فاخر متكامل مع لوحة تحكم احترافية.

## ✅ المميزات

- 🎨 تصميم فاخر وعصري
- 📱 Responsive بالكامل
- 🔐 تسجيل دخول وإنشاء حساب
- 🛒 سلة مشتريات وإتمام طلب
- 👤 ملف شخصي للمستخدم
- 📦 إدارة منتجات وفئات
- 📊 لوحة تحكم كاملة للأدمن
- ⚙️ إعدادات الموقع قابلة للتعديل بالكامل
- 🌐 CORS مفتوح (يعمل مع أي Frontend)
- 📧 لا يحتاج إعدادات بريد (تسجيل مباشر)

## 🚀 الحسابات الجاهزة

| الدور | البريد | كلمة المرور |
|-------|--------|-------------|
| Admin | admin1@tafasel.ps | admin123 |
| Staff | staff1@tafasel.ps | staff123 |

## 📦 التثبيت

### Backend:
```bash
cd backend
npm install
cp .env.example .env
# عدل MONGO_URI في .env
npm run seed
npm start
```

### Frontend:
```bash
cd frontend
npm install
npm run build
```

## 🔧 إعدادات Render

| المتغير | القيمة |
|---------|--------|
| NODE_ENV | production |
| PORT | 10000 |
| MONGO_URI | رابط MongoDB Atlas |
| JWT_SECRET | أي نص عشوائي |
| FRONTEND_URL | رابط Vercel (بدون / في النهاية) |

## 🔧 إعدادات Vercel

| المتغير | القيمة |
|---------|--------|
| VITE_API_URL | https://your-render-url.onrender.com/api |

## 🎯 ملاحظات مهمة

1. **CORS**: مفتوح تلقائياً - يعمل مع أي Frontend
2. **Email**: لا يحتاج إعدادات SMTP - التسجيل مباشر
3. **Settings**: الأدمن يقدر يعدل كل شي من لوحة التحكم
