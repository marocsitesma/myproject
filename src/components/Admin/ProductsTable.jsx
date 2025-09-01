import React, { useState, useMemo } from 'react'
import { Plus, Search, Eye, Edit, Trash2, Inbox } from 'lucide-react'
import { useLanguage } from '../../contexts/LanguageContext'
import { allProducts } from '../../lib/data'
import { formatPrice } from '../../lib/utils'
import Pagination from './Pagination'

const ITEMS_PER_PAGE = 10

const ProductsTable = () => {
  const { language } = useLanguage()
  const [currentPage, setCurrentPage] = useState(1)
  const [searchTerm, setSearchTerm] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('all')

  const texts = {
    ar: {
      title: 'إدارة المنتجات',
      addNew: 'إضافة منتج جديد',
      search: 'ابحث بالاسم...',
      allCategories: 'جميع الفئات',
      product: 'المنتج',
      category: 'الفئة',
      price: 'السعر',
      stock: 'المخزون',
      actions: 'الإجراءات',
      noResults: 'لا توجد منتجات تطابق بحثك.'
    },
    en: {
      title: 'Manage Products',
      addNew: 'Add New Product',
      search: 'Search by name...',
      allCategories: 'All Categories',
      product: 'Product',
      category: 'Category',
      price: 'Price',
      stock: 'Stock',
      actions: 'Actions',
      noResults: 'No products match your search.'
    }
  }
  const t = texts[language]

  const categories = useMemo(() => [...new Set(allProducts.map(p => p.category))], [])

  const filteredProducts = useMemo(() => {
    return allProducts
      .filter(product => categoryFilter === 'all' || product.category === categoryFilter)
      .filter(product => product.title.toLowerCase().includes(searchTerm.toLowerCase()))
  }, [searchTerm, categoryFilter])

  const paginatedProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE
    return filteredProducts.slice(startIndex, startIndex + ITEMS_PER_PAGE)
  }, [currentPage, filteredProducts])

  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE)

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
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          <option value="all">{t.allCategories}</option>
          {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
        </select>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b-2 border-gray-200 bg-gray-50">
              <th className="text-right rtl:text-left p-3 text-gray-600 font-semibold">{t.product}</th>
              <th className="text-right rtl:text-left p-3 text-gray-600 font-semibold">{t.category}</th>
              <th className="text-right rtl:text-left p-3 text-gray-600 font-semibold">{t.price}</th>
              <th className="text-right rtl:text-left p-3 text-gray-600 font-semibold">{t.stock}</th>
              <th className="text-right rtl:text-left p-3 text-gray-600 font-semibold">{t.actions}</th>
            </tr>
          </thead>
          <tbody>
            {paginatedProducts.length > 0 ? (
              paginatedProducts.map((product) => (
                <tr key={product.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="p-3 font-medium text-gray-900">{product.title}</td>
                  <td className="p-3 text-gray-700">{product.category}</td>
                  <td className="p-3 font-medium text-gray-900">{formatPrice(product.price)}</td>
                  <td className="p-3">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${product.stock > 0 || product.stock === '∞' || product.stock === 'N/A' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                      {product.stock}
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

export default ProductsTable
