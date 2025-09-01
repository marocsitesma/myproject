import React, { useState } from 'react'
import { useLanguage } from '../contexts/LanguageContext'
import { useAuth } from '../contexts/AuthContext'
import AdminLayout from '../components/Admin/AdminLayout'
import DashboardOverview from '../components/Admin/DashboardOverview'
import OrdersTable from '../components/Admin/OrdersTable'
import UsersTable from '../components/Admin/UsersTable'
import ProductsTable from '../components/Admin/ProductsTable'
import AnalyticsView from '../components/Admin/AnalyticsView'

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview')
  const { language } = useLanguage()
  const { user, isAdmin } = useAuth()

  if (!user || !isAdmin) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            {language === 'ar' ? 'غير مصرح لك بالوصول' : 'Access Denied'}
          </h2>
        </div>
      </div>
    )
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return <DashboardOverview setActiveTab={setActiveTab} />
      case 'orders':
        return <OrdersTable />
      case 'users':
        return <UsersTable />
      case 'products':
        return <ProductsTable />
      case 'analytics':
        return <AnalyticsView />
      default:
        return <DashboardOverview setActiveTab={setActiveTab} />
    }
  }

  return (
    <AdminLayout activeTab={activeTab} setActiveTab={setActiveTab}>
      {renderContent()}
    </AdminLayout>
  )
}

export default AdminDashboard
