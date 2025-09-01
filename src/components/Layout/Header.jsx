import React, { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { Menu, X, Globe, User, ShoppingCart, Star, Home, Gamepad2, Users, CreditCard, Zap, Settings } from 'lucide-react'
import { useLanguage } from '../../contexts/LanguageContext'
import { useAuth } from '../../contexts/AuthContext'
import AuthModal from '../Auth/AuthModal'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false)
  const { language, toggleLanguage } = useLanguage()
  const { user, logout, isAdmin } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const navItems = {
    ar: [
      { name: 'الرئيسية', href: '/', icon: Home },
      { name: 'حسابات الألعاب', href: '/gaming', icon: Gamepad2 },
      { name: 'خدمات SMM', href: '/smm', icon: Users },
      { name: 'الأرصدة الرقمية', href: '/credits', icon: CreditCard },
      { name: 'شحن الأرصدة', href: '/topup', icon: Zap },
      { name: 'الأدوات المدفوعة', href: '/tools', icon: Star },
    ],
    en: [
      { name: 'Home', href: '/', icon: Home },
      { name: 'Gaming Accounts', href: '/gaming', icon: Gamepad2 },
      { name: 'SMM Services', href: '/smm', icon: Users },
      { name: 'Digital Credits', href: '/credits', icon: CreditCard },
      { name: 'Top-Up', href: '/topup', icon: Zap },
      { name: 'Premium Tools', href: '/tools', icon: Star },
    ]
  }

  const handleNavigation = (href) => {
    navigate(href)
    setIsMenuOpen(false)
  }

  return (
    <header className="bg-white shadow-lg sticky top-0 z-50">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div 
            className="flex items-center space-x-2 rtl:space-x-reverse cursor-pointer"
            onClick={() => navigate('/')}
          >
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-2 rounded-lg">
              <Star className="w-6 h-6" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              MarocSites.ma
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8 rtl:space-x-reverse">
            {navItems[language].map((item) => (
              <button
                key={item.name}
                onClick={() => handleNavigation(item.href)}
                className={`flex items-center space-x-2 rtl:space-x-reverse font-medium transition-colors ${
                  location.pathname === item.href
                    ? 'text-blue-600'
                    : 'text-gray-700 hover:text-blue-600'
                }`}
              >
                <item.icon className="w-4 h-4" />
                <span>{item.name}</span>
              </button>
            ))}
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-4 rtl:space-x-reverse">
            {/* Language Toggle */}
            <button
              onClick={toggleLanguage}
              className="flex items-center space-x-1 rtl:space-x-reverse text-gray-600 hover:text-blue-600 transition-colors"
            >
              <Globe className="w-4 h-4" />
              <span className="text-sm font-medium">
                {language === 'ar' ? 'EN' : 'عربي'}
              </span>
            </button>

            {/* Cart */}
            <button className="relative p-2 text-gray-600 hover:text-blue-600 transition-colors">
              <ShoppingCart className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                3
              </span>
            </button>

            {/* User Menu */}
            {user ? (
              <div className="flex items-center space-x-2 rtl:space-x-reverse">
                <button
                  onClick={() => navigate('/dashboard')}
                  className="flex items-center space-x-2 rtl:space-x-reverse text-gray-600 hover:text-blue-600 transition-colors"
                >
                  <User className="w-4 h-4" />
                  <span className="text-sm">{user.name}</span>
                </button>
                
                {isAdmin && (
                  <button
                    onClick={() => navigate('/admin')}
                    className="bg-purple-600 text-white px-3 py-1 rounded-lg text-sm hover:bg-purple-700 transition-colors flex items-center space-x-1 rtl:space-x-reverse"
                  >
                    <Settings className="w-3 h-3" />
                    <span>{language === 'ar' ? 'إدارة' : 'Admin'}</span>
                  </button>
                )}
                
                <button
                  onClick={logout}
                  className="text-gray-600 hover:text-red-600 transition-colors text-sm"
                >
                  {language === 'ar' ? 'خروج' : 'Logout'}
                </button>
              </div>
            ) : (
              <button
                onClick={() => setIsAuthModalOpen(true)}
                className="flex items-center space-x-1 rtl:space-x-reverse bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                <User className="w-4 h-4" />
                <span>{language === 'ar' ? 'دخول' : 'Login'}</span>
              </button>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 text-gray-600 hover:text-blue-600"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden mt-4 py-4 border-t">
            {navItems[language].map((item) => (
              <button
                key={item.name}
                onClick={() => handleNavigation(item.href)}
                className={`w-full flex items-center space-x-3 rtl:space-x-reverse py-3 px-2 font-medium transition-colors ${
                  location.pathname === item.href
                    ? 'text-blue-600 bg-blue-50'
                    : 'text-gray-700 hover:text-blue-600 hover:bg-gray-50'
                } rounded-lg`}
              >
                <item.icon className="w-5 h-5" />
                <span>{item.name}</span>
              </button>
            ))}
          </div>
        )}
      </nav>

      <AuthModal 
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
      />
    </header>
  )
}

export default Header
