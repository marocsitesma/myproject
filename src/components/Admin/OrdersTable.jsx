import React, { useState, useMemo } from 'react'
import { Plus, Search, Eye, Edit, Trash2, Inbox } from 'lucide-react'
import { useLanguage } from '../../contexts/LanguageContext'
import { mockOrders } from '../../lib/data'
import { formatPrice, formatDate } from '../../lib/utils'
import Pagination from './Pagination'

const ITEMS_PER_PAGE = 10

const OrdersTable = () => {
  const { language } = useLanguage()
  const [currentPage, setCurrentPage] = useState(1)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')

  const texts = {
    ar: {
      title: 'إدارة الطلبات',
      addNew: 'إضافة طلب جديد',
      search: 'ابحث بالرقم أو العميل...',
      allStatuses: 'جميع الحالات',
      orderNumber: 'رقم الطلب',
      customer: 'العميل',
      amount: 'المبلغ',
      status: 'الحالة',
      date: 'التاريخ',
      actions: 'الإجراءات',
      pending: 'في الانتظار',
      processing: 'قيد المعالجة',
      completed: 'مكتمل',
      cancelled: 'ملغي',
      noResults: 'لا توجد طلبات تطابق بحثك.'
    },
    en: {
      title: 'Manage Orders',
      addNew: 'Add New Order',
      search: 'Search by ID or customer...',
      allStatuses: 'All Statuses',
      orderNumber: 'Order #',
      customer: 'Customer',
      amount: 'Amount',
      status: 'Status',
      date: 'Date',
      actions: 'Actions',
      pending: 'Pending',
      processing: 'Processing',
      completed: 'Completed',
      cancelled: 'Cancelled',
      noResults: 'No orders match your search.'
    }
  }
  const t = texts[language]

  const filteredOrders = useMemo(() => {
    return mockOrders
      .filter(order => statusFilter === 'all' || order.status === statusFilter)
      .filter(order =>
        order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        order.customer.toLowerCase().includes(searchTerm.toLowerCase())
      )
  }, [searchTerm, statusFilter])

  const paginatedOrders = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE
    return filteredOrders.slice(startIndex, startIndex + ITEMS_PER_PAGE)
  }, [currentPage, filteredOrders])

  const totalPages = Math.ceil(filteredOrders.length / ITEMS_PER_PAGE)

  const getStatusColor = (status) => {
    const colors = {
      pending: 'bg-yellow-100 text-yellow-800',
      processing: 'bg-blue-100 text-blue-800',
      completed: 'bg-green-100 text-green-800',
      cancelled: 'bg-red-100 text-red-800'
    }
    return colors[status] || 'bg-gray-100 text-gray-800'
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">{t.title}</h2>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2 rtl:space-x-reverse">
          <Plus className="w-4 h-4" />
          <span>{t.addNew}</span>
        </button>
      </div>

      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="flex-1 relative">
          <Search className="absolute left-3 rtl:left-auto rtl:right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder={t.search}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 rtl:pl-4 rtl:pr-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          <option value="all">{t.allStatuses}</option>
          <option value="pending">{t.pending}</option>
          <option value="processing">{t.processing}</option>
          <option value="completed">{t.completed}</option>
          <option value="cancelled">{t.cancelled}</option>
        </select>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b-2 border-gray-200 bg-gray-50">
              <th className="text-right rtl:text-left p-3 text-gray-600 font-semibold">{t.orderNumber}</th>
              <th className="text-right rtl:text-left p-3 text-gray-600 font-semibold">{t.customer}</th>
              <th className="text-right rtl:text-left p-3 text-gray-600 font-semibold">{t.amount}</th>
              <th className="text-right rtl:text-left p-3 text-gray-600 font-semibold">{t.status}</th>
              <th className="text-right rtl:text-left p-3 text-gray-600 font-semibold">{t.date}</th>
              <th className="text-right rtl:text-left p-3 text-gray-600 font-semibold">{t.actions}</th>
            </tr>
          </thead>
          <tbody>
            {paginatedOrders.length > 0 ? (
              paginatedOrders.map((order) => (
                <tr key={order.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="p-3 font-medium text-gray-900">{order.id}</td>
                  <td className="p-3 text-gray-700">{order.customer}</td>
                  <td className="p-3 font-medium text-gray-900">{formatPrice(order.amount)}</td>
                  <td className="p-3">
                    <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                      {t[order.status]}
                    </span>
                  </td>
                  <td className="p-3 text-gray-600">{formatDate(order.date)}</td>
                  <td className="p-3">
                    <div className="flex items-center space-x-2 rtl:space-x-reverse">
                      <button className="text-blue-600 hover:text-blue-800 p-1 rounded-md hover:bg-blue-100"><Eye className="w-4 h-4" /></button>
                      <button className="text-green-600 hover:text-green-800 p-1 rounded-md hover:bg-green-100"><Edit className="w-4 h-4" /></button>
                      <button className="text-red-600 hover:text-red-800 p-1 rounded-md hover:bg-red-100"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="text-center py-12">
                  <Inbox className="w-12 h-12 mx-auto text-gray-300 mb-2" />
                  <p className="text-gray-500">{t.noResults}</p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />
    </div>
  )
}

export default OrdersTable
