import React, { useState, useMemo } from 'react'
import { Plus, Search, Eye, Edit, Trash2, Inbox } from 'lucide-react'
import { useLanguage } from '../../contexts/LanguageContext'
import { mockUsers } from '../../lib/data'
import { formatDate } from '../../lib/utils'
import Pagination from './Pagination'

const ITEMS_PER_PAGE = 10

const UsersTable = () => {
  const { language } = useLanguage()
  const [currentPage, setCurrentPage] = useState(1)
  const [searchTerm, setSearchTerm] = useState('')

  const texts = {
    ar: {
      title: 'إدارة المستخدمين',
      addNew: 'إضافة مستخدم جديد',
      search: 'ابحث بالاسم أو الإيميل...',
      user: 'المستخدم',
      email: 'البريد الإلكتروني',
      role: 'الدور',
      joinDate: 'تاريخ الانضمام',
      orders: 'الطلبات',
      actions: 'الإجراءات',
      noResults: 'لا يوجد مستخدمون يطابقون بحثك.'
    },
    en: {
      title: 'Manage Users',
      addNew: 'Add New User',
      search: 'Search by name or email...',
      user: 'User',
      email: 'Email',
      role: 'Role',
      joinDate: 'Join Date',
      orders: 'Orders',
      actions: 'Actions',
      noResults: 'No users match your search.'
    }
  }
  const t = texts[language]

  const filteredUsers = useMemo(() => {
    return mockUsers.filter(user =>
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase())
    )
  }, [searchTerm])

  const paginatedUsers = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE
    return filteredUsers.slice(startIndex, startIndex + ITEMS_PER_PAGE)
  }, [currentPage, filteredUsers])

  const totalPages = Math.ceil(filteredUsers.length / ITEMS_PER_PAGE)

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
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b-2 border-gray-200 bg-gray-50">
              <th className="text-right rtl:text-left p-3 text-gray-600 font-semibold">{t.user}</th>
              <th className="text-right rtl:text-left p-3 text-gray-600 font-semibold">{t.role}</th>
              <th className="text-right rtl:text-left p-3 text-gray-600 font-semibold">{t.orders}</th>
              <th className="text-right rtl:text-left p-3 text-gray-600 font-semibold">{t.joinDate}</th>
              <th className="text-right rtl:text-left p-3 text-gray-600 font-semibold">{t.actions}</th>
            </tr>
          </thead>
          <tbody>
            {paginatedUsers.length > 0 ? (
              paginatedUsers.map((user) => (
                <tr key={user.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="p-3">
                    <div className="flex items-center space-x-3 rtl:space-x-reverse">
                      <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full" />
                      <div>
                        <div className="font-medium text-gray-900">{user.name}</div>
                        <div className="text-sm text-gray-500">{user.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="p-3 text-gray-700 capitalize">{user.role}</td>
                  <td className="p-3 font-medium text-gray-900">{user.orders}</td>
                  <td className="p-3 text-gray-600">{formatDate(user.joinDate)}</td>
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
                <td colSpan="5" className="text-center py-12">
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

export default UsersTable
