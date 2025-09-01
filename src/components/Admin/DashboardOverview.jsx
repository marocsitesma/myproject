import React from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts'
import { Users, ShoppingCart, DollarSign, Package, Eye, Plus, Edit, Trash2, ArrowRight } from 'lucide-react'
import { useLanguage } from '../../contexts/LanguageContext'
import { mockOrders } from '../../lib/data'
import { formatPrice } from '../../lib/utils'

const DashboardOverview = ({ setActiveTab }) => {
  const { language } = useLanguage()

  const texts = {
    ar: {
      totalRevenue: 'إجمالي الإيرادات',
      totalOrders: 'إجمالي الطلبات',
      totalUsers: 'إجمالي المستخدمين',
      totalProducts: 'إجمالي المنتجات',
      salesTrend: 'اتجاه المبيعات',
      orderStatus: 'حالة الطلبات',
      recentOrders: 'الطلبات الحديثة',
      orderNumber: 'رقم الطلب',
      customer: 'العميل',
      amount: 'المبلغ',
      status: 'الحالة',
      actions: 'الإجراءات',
      viewAll: 'عرض الكل',
      pending: 'في الانتظار',
      processing: 'قيد المعالجة',
      completed: 'مكتمل',
      cancelled: 'ملغي'
    },
    en: {
      totalRevenue: 'Total Revenue',
      totalOrders: 'Total Orders',
      totalUsers: 'Total Users',
      totalProducts: 'Total Products',
      salesTrend: 'Sales Trend',
      orderStatus: 'Order Status',
      recentOrders: 'Recent Orders',
      orderNumber: 'Order #',
      customer: 'Customer',
      amount: 'Amount',
      status: 'Status',
      actions: 'Actions',
      viewAll: 'View All',
      pending: 'Pending',
      processing: 'Processing',
      completed: 'Completed',
      cancelled: 'Cancelled'
    }
  }
  const t = texts[language]

  const salesData = [
    { month: 'Jan', sales: 4000 }, { month: 'Feb', sales: 3000 },
    { month: 'Mar', sales: 5000 }, { month: 'Apr', sales: 4500 },
    { month: 'May', sales: 6000 }, { month: 'Jun', sales: 5500 }
  ]

  const statusData = [
    { name: t.completed, value: mockOrders.filter(o => o.status === 'completed').length, color: '#10B981' },
    { name: t.processing, value: mockOrders.filter(o => o.status === 'processing').length, color: '#3B82F6' },
    { name: t.pending, value: mockOrders.filter(o => o.status === 'pending').length, color: '#F59E0B' },
    { name: t.cancelled, value: mockOrders.filter(o => o.status === 'cancelled').length, color: '#EF4444' }
  ]

  const stats = [
    { label: t.totalRevenue, value: formatPrice(125000), icon: DollarSign, color: 'text-green-600', bg: 'bg-green-100', change: '+12.5%' },
    { label: t.totalOrders, value: '1,234', icon: ShoppingCart, color: 'text-blue-600', bg: 'bg-blue-100', change: '+8.2%' },
    { label: t.totalUsers, value: '5,678', icon: Users, color: 'text-purple-600', bg: 'bg-purple-100', change: '+15.3%' },
    { label: t.totalProducts, value: '89', icon: Package, color: 'text-orange-600', bg: 'bg-orange-100', change: '+3.1%' }
  ]

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className={`w-12 h-12 ${stat.bg} rounded-xl flex items-center justify-center`}>
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
              <span className="text-green-600 text-sm font-medium">{stat.change}</span>
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
            <div className="text-gray-600 text-sm">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        <div className="lg:col-span-3 bg-white rounded-2xl p-6 shadow-sm">
          <h3 className="text-xl font-bold text-gray-900 mb-6">{t.salesTrend}</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="month" axisLine={false} tickLine={false} />
              <YAxis axisLine={false} tickLine={false} />
              <Tooltip cursor={{ fill: 'rgba(243, 244, 246, 0.5)' }} />
              <Bar dataKey="sales" fill="#3B82F6" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-sm">
          <h3 className="text-xl font-bold text-gray-900 mb-6">{t.orderStatus}</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={statusData} cx="50%" cy="50%" innerRadius={60} outerRadius={100} fill="#8884d8" dataKey="value" paddingAngle={5}>
                {statusData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-gray-900">{t.recentOrders}</h3>
          <button onClick={() => setActiveTab('orders')} className="text-blue-600 font-medium hover:text-blue-800 flex items-center space-x-1 rtl:space-x-reverse">
            <span>{t.viewAll}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-right rtl:text-left p-3 text-gray-600 font-medium">{t.orderNumber}</th>
                <th className="text-right rtl:text-left p-3 text-gray-600 font-medium">{t.customer}</th>
                <th className="text-right rtl:text-left p-3 text-gray-600 font-medium">{t.amount}</th>
                <th className="text-right rtl:text-left p-3 text-gray-600 font-medium">{t.status}</th>
                <th className="text-right rtl:text-left p-3 text-gray-600 font-medium">{t.actions}</th>
              </tr>
            </thead>
            <tbody>
              {mockOrders.slice(0, 5).map((order) => (
                <tr key={order.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="p-3 font-medium text-gray-900">{order.id}</td>
                  <td className="p-3 text-gray-700">{order.customer}</td>
                  <td className="p-3 font-medium text-gray-900">{formatPrice(order.amount)}</td>
                  <td className="p-3">
                    <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${
                      order.status === 'completed' ? 'bg-green-100 text-green-800' :
                      order.status === 'processing' ? 'bg-blue-100 text-blue-800' :
                      order.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {t[order.status]}
                    </span>
                  </td>
                  <td className="p-3">
                    <div className="flex items-center space-x-2 rtl:space-x-reverse">
                      <button className="text-blue-600 hover:text-blue-800 p-1 rounded-md hover:bg-blue-100"><Eye className="w-4 h-4" /></button>
                      <button className="text-green-600 hover:text-green-800 p-1 rounded-md hover:bg-green-100"><Edit className="w-4 h-4" /></button>
                      <button className="text-red-600 hover:text-red-800 p-1 rounded-md hover:bg-red-100"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default DashboardOverview
