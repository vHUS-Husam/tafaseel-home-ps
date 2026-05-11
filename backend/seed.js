import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import User from './models/User.js';
import Settings from './models/Settings.js';

dotenv.config();

const MONGO_URI = process.env.MONGO_URI;

async function seed() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing users
    await User.deleteMany({});
    console.log('🗑️ Cleared existing users');

    // Create admin
    const adminPassword = await bcrypt.hash('admin123', 10);
    await User.create({
      name: 'Admin',
      email: 'admin1@tafasel.ps',
      password: adminPassword,
      phone: '0568850800',
      role: 'admin',
      isVerified: true,
      isActive: true,
    });
    console.log('✅ Admin created: admin1@tafasel.ps / admin123');

    // Create staff
    const staffPassword = await bcrypt.hash('staff123', 10);
    await User.create({
      name: 'Staff',
      email: 'staff1@tafasel.ps',
      password: staffPassword,
      phone: '0568850800',
      role: 'staff',
      isVerified: true,
      isActive: true,
    });
    console.log('✅ Staff created: staff1@tafasel.ps / staff123');

    // Create default settings
    await Settings.deleteMany({});
    await Settings.create({
      siteName: 'تفاصيل هوم',
      siteDescription: 'متجر أثاث فاخر في نابلس - فلسطين',
      address: 'فلسطين - نابلس - شارع القدس',
      phone: '0568850800',
      whatsapp: '+972568850800',
      email: 'info@tafasel.ps',
      shippingCost: 75,
      freeShippingThreshold: 1000,
      currency: '₪',
      workingHours: {
        saturday: '10:00 ص - 11:00 م',
        sunday: '10:00 ص - 11:00 م',
        monday: '10:00 ص - 11:00 م',
        tuesday: '10:00 ص - 11:00 م',
        wednesday: '10:00 ص - 11:00 م',
        thursday: '10:00 ص - 11:00 م',
        friday: 'مغلق',
      },
      socialMedia: {
        facebook: 'https://www.facebook.com/slimline250/',
        instagram: 'https://www.instagram.com/tfasel.home',
        whatsapp: 'https://wa.me/972568850800',
        telegram: '',
        tiktok: '',
      },
    });
    console.log('✅ Default settings created');

    console.log('\n🎉 Seed completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seed error:', error.message);
    process.exit(1);
  }
}

seed();
