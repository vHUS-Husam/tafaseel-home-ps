import mongoose from 'mongoose';

const settingsSchema = new mongoose.Schema({
  siteName: {
    type: String,
    default: 'تفاصيل هوم',
  },
  siteDescription: {
    type: String,
    default: 'متجر أثاث فاخر في نابلس - فلسطين',
  },
  siteLogo: {
    type: String,
    default: '',
  },
  siteFavicon: {
    type: String,
    default: '',
  },
  email: {
    type: String,
    default: 'info@tafasel.ps',
  },
  phone: {
    type: String,
    default: '0568850800',
  },
  whatsapp: {
    type: String,
    default: '+972568850800',
  },
  address: {
    type: String,
    default: 'فلسطين - نابلس - شارع القدس',
  },
  shippingCost: {
    type: Number,
    default: 75,
  },
  freeShippingThreshold: {
    type: Number,
    default: 1000,
  },
  currency: {
    type: String,
    default: '₪',
  },
  workingHours: {
    saturday: { type: String, default: '10:00 ص - 11:00 م' },
    sunday: { type: String, default: '10:00 ص - 11:00 م' },
    monday: { type: String, default: '10:00 ص - 11:00 م' },
    tuesday: { type: String, default: '10:00 ص - 11:00 م' },
    wednesday: { type: String, default: '10:00 ص - 11:00 م' },
    thursday: { type: String, default: '10:00 ص - 11:00 م' },
    friday: { type: String, default: 'مغلق' },
  },
  socialMedia: {
    facebook: { type: String, default: '' },
    instagram: { type: String, default: '' },
    whatsapp: { type: String, default: '' },
    telegram: { type: String, default: '' },
    tiktok: { type: String, default: '' },
  },
  aboutUs: {
    title: { type: String, default: 'من نحن' },
    content: { type: String, default: '' },
    image: { type: String, default: '' },
  },
  homePage: {
    heroTitle: { type: String, default: 'أثاث يعكس ذوقك الرفيع' },
    heroSubtitle: { type: String, default: 'اكتشف تشكيلتنا الفاخرة من الأثاث العصري والكلاسيكي' },
    heroImage: { type: String, default: '' },
  },
  footer: {
    description: { type: String, default: '' },
    links: [{ label: String, url: String }],
  },
  policies: {
    privacyPolicy: { type: String, default: '' },
    termsConditions: { type: String, default: '' },
    shippingPolicy: { type: String, default: '' },
    returnPolicy: { type: String, default: '' },
    faq: { type: String, default: '' },
  },
}, {
  timestamps: true,
});

const Settings = mongoose.model('Settings', settingsSchema);
export default Settings;
