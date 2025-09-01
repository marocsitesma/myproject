import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { User, ShoppingBag, Star, Settings, CreditCard, Package, Clock, CheckCircle, X, Inbox } from 'lucide-react'
import { useLanguage } from '../contexts/LanguageContext'
import { useAuth } from '../contexts/AuthContext'
import { mockOrders } from '../lib/data'
import { formatPrice, formatDate } from '../lib/utils'

const UserDashboard = () => {
  const [activeTab, setActiveTab] = useState('orders')
  const { language } = useLanguage()
  const { user } = useAuth()

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            {language === 'ar' ? 'يجب تسجيل الدخول أولاً' : 'Please login first'}
          </h2>
        </div>
      </div>
    )
  }

  const texts = {
    ar: {
      title: 'لوحة التحكم',
      orders: 'طلباتي',
      profile: 'الملف الشخصي',
      points: 'النقاط',
      settings: 'الإعدادات',
      totalOrders: 'إجمالي الطلبات',
      completedOrders: 'الطلبات المكتملة',
      totalSpent: 'إجمالي المبلغ المنفق',
      loyaltyPoints: 'نقاط الولاء',
      orderHistory: 'تاريخ الطلبات',
      orderNumber: 'رقم الطلب',
      service: 'الخدمة',
      amount: 'المبلغ',
      status: 'الحالة',
      date: 'التاريخ',
      pending: 'في الانتظار',
      processing: 'قيد المعالجة',
      completed: 'مكتمل',
      cancelled: 'ملغي',
      viewDetails: 'عرض التفاصيل',
      personalInfo: 'المعلومات الشخصية',
      name: 'الاسم',
      email: 'البريد الإلكتروني',
      phone: 'رقم الهاتف',
      address: 'العنوان',
      save: 'حفظ',
      noOrders: 'ليس لديك أي طلبات بعد.',
      startShopping: 'ابدأ التسوق'
    },
    en: {
      title: 'Dashboard',
      orders: 'My Orders',
      profile: 'Profile',
      points: 'Points',
      settings: 'Settings',
      totalOrders: 'Total Orders',
      completedOrders: 'Completed Orders',
      totalSpent: 'Total Spent',
      loyaltyPoints: 'Loyalty Points',
      orderHistory: 'Order History',
      orderNumber: 'Order #',
      service: 'Service',
      amount: 'Amount',
      status: 'Status',
      date: 'Date',
      pending: 'Pending',
      processing: 'Processing',
      completed: 'Completed',
      cancelled: 'Cancelled',
      viewDetails: 'View Details',
      personalInfo: 'Personal Information',
      name: 'Name',
      email: 'Email',
      phone: 'Phone',
      address: 'Address',
      save: 'Save',
      noOrders: 'You have no orders yet.',
      startShopping: 'Start Shopping'
    }
  }

  const t = texts[language]

  const tabs = [
    { id: 'orders', label: t.orders, icon: ShoppingBag },
    { id: 'profile', label: t.profile, icon: User },
    { id: 'points', label: t.points, icon: Star },
    { id: 'settings', label: t.settings, icon: Settings }
  ]

  const stats = [
    {
      label: t.totalOrders,
      value: mockOrders.length,
      icon: Package,
      color: 'text-blue-600',
      bg: 'bg-blue-100'
    },
    {
      label: t.completedOrders,
      value: mockOrders.filter(o => o.status === 'completed').length,
      icon: CheckCircle,
      color: 'text-green-600',
      bg: 'bg-green-100'
    },
    {
      label: t.totalSpent,
      value: formatPrice(mockOrders.reduce((sum, order) => sum + order.amount, 0)),
      icon: CreditCard,
      color: 'text-purple-600',
      bg: 'bg-purple-100'
    },
    {
      label: t.loyaltyPoints,
      value: user.points || 0,
      icon: Star,
      color: 'text-yellow-600',
      bg: 'bg-yellow-100'
    }
  ]

  const getStatusColor = (status) => {
    const colors = {
      pending: 'bg-yellow-100 text-yellow-800',
      processing: 'bg-blue-100 text-blue-800',
      completed: 'bg-green-100 text-green-800',
      cancelled: 'bg-red-100 text-red-800'
    }
    return colors[status] || 'bg-gray-100 text-gray-800'
  }

  const getStatusIcon = (status) => {
    const icons = {
      pending: Clock,
      processing: Package,
      completed: CheckCircle,
      cancelled: X
    }
    return icons[status] || Clock
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-8 pb-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{t.title}</h1>
          <p className="text-gray-600">
            {language === 'ar' ? `مرحباً ${user.name}` : `Welcome ${user.name}`}
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-2xl p-6 shadow-sm">
              <div className="flex items-center space-x-3 rtl:space-x-reverse">
                <div className={`w-12 h-12 ${stat.bg} rounded-xl flex items-center justify-center`}>
                  <stat.icon className={`w-6 h-6 ${stat.color}`} />
                </div>
                <div>
                  <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                  <div className="text-gray-600 text-sm">{stat.label}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-sm p-4 sticky top-24">
              <nav className="space-y-2">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center space-x-3 rtl:space-x-reverse px-4 py-3 rounded-xl transition-all duration-300 ${
                      activeTab === tab.id
                        ? 'bg-blue-600 text-white'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    <tab.icon className="w-5 h-5" />
                    <span>{tab.label}</span>
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* Content */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-2xl shadow-sm p-8">
              {activeTab === 'orders' && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">{t.orderHistory}</h2>
                  {mockOrders.length > 0 ? (
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="border-b border-gray-200">
                            <th className="text-right rtl:text-left py-3 text-gray-600 font-medium">{t.orderNumber}</th>
                            <th className="text-right rtl:text-left py-3 text-gray-600 font-medium">{t.service}</th>
                            <th className="text-right rtl:text-left py-3 text-gray-600 font-medium">{t.amount}</th>
                            <th className="text-right rtl:text-left py-3 text-gray-600 font-medium">{t.status}</th>
                            <th className="text-right rtl:text-left py-3 text-gray-600 font-medium">{t.date}</th>
                          </tr>
                        </thead>
                        <tbody>
                          {mockOrders.map((order) => {
                            const StatusIcon = getStatusIcon(order.status)
                            return (
                              <tr key={order.id} className="border-b border-gray-100 hover:bg-gray-50">
                                <td className="py-4 font-medium text-gray-900">{order.id}</td>
                                <td className="py-4 text-gray-700">{order.service}</td>
                                <td className="py-4 font-medium text-gray-900">{formatPrice(order.amount)}</td>
                                <td className="py-4">
                                  <span className={`inline-flex items-center space-x-1 rtl:space-x-reverse px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                                    <StatusIcon className="w-3 h-3" />
                                    <span>{t[order.status]}</span>
                                  </span>
                                </td>
                                <td className="py-4 text-gray-600">{formatDate(order.date)}</td>
                              </tr>
                            )
                          })}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <div className="text-center py-12">
                      <Inbox className="w-16 h-16 mx-auto text-gray-300 mb-4" />
                      <h3 className="text-xl font-bold text-gray-800">{t.noOrders}</h3>
                      <p className="text-gray-500 mt-2 mb-6">
                        {language === 'ar' ? 'جميع طلباتك ستظهر هنا.' : 'All your orders will appear here.'}
                      </p>
                      <Link
                        to="/"
                        className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
                      >
                        {t.startShopping}
                      </Link>
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'profile' && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">{t.personalInfo}</h2>
                  <form className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">{t.name}</label>
                      <input
                        type="text"
                        defaultValue={user.name}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">{t.email}</label>
                      <input
                        type="email"
                        defaultValue={user.email}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">{t.phone}</label>
                      <input
                        type="tel"
                        placeholder="+212 6XX XXX XXX"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">{t.address}</label>
                      <textarea
                        rows={3}
                        placeholder={language === 'ar' ? 'العنوان الكامل' : 'Full address'}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    <button
                      type="submit"
                      className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      {t.save}
                    </button>
                  </form>
                </div>
              )}

              {activeTab === 'points' && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">{t.loyaltyPoints}</h2>
                  <div className="text-center py-12">
                    <div className="w-24 h-24 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Star className="w-12 h-12 text-yellow-600" />
                    </div>
                    <div className="text-4xl font-bold text-yellow-600 mb-2">{user.points}</div>
                    <p className="text-gray-600">
                      {language === 'ar' ? 'نقاط الولاء المتاحة' : 'Available loyalty points'}
                    </p>
                  </div>
                </div>
              )}

              {activeTab === 'settings' && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">{t.settings}</h2>
                  <div className="space-y-6">
                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <span className="font-medium text-gray-900">
                        {language === 'ar' ? 'إشعارات البريد الإلكتروني' : 'Email Notifications'}
                      </span>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" defaultChecked />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                      </label>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <span className="font-medium text-gray-900">
                        {language === 'ar' ? 'إشعارات الطلبات' : 'Order Notifications'}
                      </span>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" defaultChecked />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                      </label>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default UserDashboard
