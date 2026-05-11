import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Menu, X, ShoppingCart, User, LogOut, Settings, Package, Users, MessageSquare, LayoutDashboard } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user, isAdmin, isStaff, logout } = useAuth();
  const navigate = useNavigate();

  const navLinks = [
    { name: 'الرئيسية', path: '/' },
    { name: 'المنتجات', path: '/products' },
    { name: 'من نحن', path: '/about' },
    { name: 'تواصل معنا', path: '/contact' },
  ];

  return (
    <nav className="bg-white/90 backdrop-blur-md sticky top-0 z-50 border-b border-primary-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">ت</span>
            </div>
            <span className="text-xl font-bold text-primary-800 hidden sm:block">تفاصيل هوم</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="text-gray-600 hover:text-primary-600 font-medium transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Right Side */}
          <div className="flex items-center gap-3">
            {user ? (
              <div className="flex items-center gap-3">
                {isStaff && (
                  <Link
                    to="/admin"
                    className="hidden sm:flex items-center gap-2 bg-primary-500 text-white px-4 py-2 rounded-lg hover:bg-primary-600 transition-colors"
                  >
                    <LayoutDashboard size={18} />
                    <span>لوحة التحكم</span>
                  </Link>
                )}
                <Link to="/cart" className="p-2 text-gray-600 hover:text-primary-600 transition-colors relative">
                  <ShoppingCart size={22} />
                </Link>
                <div className="relative group">
                  <button className="flex items-center gap-2 p-2 text-gray-600 hover:text-primary-600 transition-colors">
                    <User size={22} />
                  </button>
                  <div className="absolute left-0 top-full mt-2 w-48 bg-white rounded-xl shadow-xl border border-primary-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                    <div className="p-3 border-b border-gray-100">
                      <p className="font-medium text-gray-800">{user.name}</p>
                      <p className="text-sm text-gray-500">{user.email}</p>
                    </div>
                    <Link to="/profile" className="flex items-center gap-2 px-4 py-2.5 hover:bg-primary-50 text-gray-700">
                      <User size={16} /> الملف الشخصي
                    </Link>
                    <Link to="/orders" className="flex items-center gap-2 px-4 py-2.5 hover:bg-primary-50 text-gray-700">
                      <Package size={16} /> طلباتي
                    </Link>
                    <button
                      onClick={logout}
                      className="flex items-center gap-2 px-4 py-2.5 hover:bg-red-50 text-red-600 w-full text-right"
                    >
                      <LogOut size={16} /> تسجيل الخروج
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  to="/login"
                  className="hidden sm:block px-4 py-2 text-primary-600 font-medium hover:bg-primary-50 rounded-lg transition-colors"
                >
                  دخول
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 bg-primary-500 text-white font-medium rounded-lg hover:bg-primary-600 transition-colors"
                >
                  حساب جديد
                </Link>
              </div>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 text-gray-600"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100">
          <div className="px-4 py-3 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className="block px-4 py-2 text-gray-700 hover:bg-primary-50 rounded-lg"
              >
                {link.name}
              </Link>
            ))}
            {isStaff && (
              <Link
                to="/admin"
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-2 px-4 py-2 text-primary-600 hover:bg-primary-50 rounded-lg"
              >
                <LayoutDashboard size={18} /> لوحة التحكم
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
