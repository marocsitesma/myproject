import React from 'react'
import { useLanguage } from '../../contexts/LanguageContext'
import { useAuth } from '../../contexts/AuthContext'
import { TrendingUp, ShoppingCart, Users, Package, BarChart } from 'lucide-react'

const AdminLayout = ({ children, activeTab, setActiveTab }) => {
  const { language } = useLanguage()
  const { user } = useAuth()

  const texts = {
    ar: {
      title: 'لوحة التحكم الإدارية',
      overview: 'نظرة عامة',
      orders: 'الطلبات',
      users: 'المستخدمين',
      products: 'المنتجات',
      analytics: 'الإحصائيات',
    },
    en: {
      title: 'Admin Dashboard',
      overview: 'Overview',
      orders: 'Orders',
      users: 'Users',
      products: 'Products',
      analytics: 'Analytics',
    }
  }
  const t = texts[language]

  const tabs = [
    { id: 'overview', label: t.overview, icon: TrendingUp },
    { id: 'orders', label: t.orders, icon: ShoppingCart },
    { id: 'users', label: t.users, icon: Users },
    { id: 'products', label: t.products, icon: Package },
    { id: 'analytics', label: t.analytics, icon: BarChart }
  ]

  return (
    <div className="min-h-screen bg-gray-100 pt-8 pb-12">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{t.title}</h1>
          <p className="text-gray-600">
            {language === 'ar' ? `مرحباً بعودتك، ${user.name}` : `Welcome back, ${user.name}`}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-sm p-4 sticky top-24">
              <nav className="space-y-2">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center space-x-3 rtl:space-x-reverse px-4 py-3 rounded-xl transition-all duration-300 ${
                      activeTab === tab.id
                        ? 'bg-blue-600 text-white shadow-md'
                        : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                    }`}
                  >
                    <tab.icon className="w-5 h-5" />
                    <span className="font-medium">{tab.label}</span>
                  </button>
                ))}
              </nav>
            </div>
          </div>

          <div className="lg:col-span-4">
            {children}
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminLayout
