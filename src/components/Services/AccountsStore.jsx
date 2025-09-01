import React, { useState } from 'react'
import { Search, Filter, Clock, Package, ArrowRight } from 'lucide-react'
import { useLanguage } from '../../contexts/LanguageContext'
import { accountsStore } from '../../lib/data'
import { formatPrice } from '../../lib/utils'

const AccountsStore = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedPlatform, setSelectedPlatform] = useState('all')
  const { language } = useLanguage()

  const texts = {
    ar: {
      title: 'متجر الحسابات المدفوعة',
      subtitle: 'حسابات بريميوم أصلية لجميع المنصات الشهيرة',
      search: 'ابحث عن منصة...',
      filter: 'فلترة',
      allPlatforms: 'جميع المنصات',
      duration: 'المدة:',
      stock: 'متوفر:',
      delivery: 'التسليم:',
      instant: 'فوري',
      manual: 'يدوي (عبر واتساب)',
      buyNow: 'اشتري الآن',
      pieces: 'قطعة'
    },
    en: {
      title: 'Premium Accounts Store',
      subtitle: 'Original premium accounts for all popular platforms',
      search: 'Search platform...',
      filter: 'Filter',
      allPlatforms: 'All Platforms',
      duration: 'Duration:',
      stock: 'In Stock:',
      delivery: 'Delivery:',
      instant: 'Instant',
      manual: 'Manual (via WhatsApp)',
      buyNow: 'Buy Now',
      pieces: 'pieces'
    }
  }

  const t = texts[language]

  const platforms = ['all', 'Netflix', 'Spotify', 'Disney+', 'YouTube', 'Adobe']

  const filteredAccounts = accountsStore.filter(account => {
    const matchesSearch = account.platform.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesPlatform = selectedPlatform === 'all' || account.platform === selectedPlatform
    return matchesSearch && matchesPlatform
  })

  const handlePurchase = (account) => {
    if (account.delivery === 'instant') {
      // Simulate instant delivery
      alert(`Account delivered! Check your email for ${account.platform} ${account.type} - ${account.duration}`)
    } else {
      // WhatsApp for manual delivery
      const message = `سلام، بغيت نشري ${account.platform} ${account.type} لمدة ${account.duration} - السعر: ${formatPrice(account.price)}`
      const whatsappUrl = `https://wa.me/212753219510?text=${encodeURIComponent(message)}`
      window.open(whatsappUrl, '_blank')
    }
  }

  return (
    <section id="accounts" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">{t.title}</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">{t.subtitle}</p>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col md:flex-row gap-4 mb-8 bg-white p-6 rounded-2xl shadow-sm">
          <div className="flex-1 relative">
            <Search className="absolute left-3 rtl:left-auto rtl:right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder={t.search}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 rtl:pl-4 rtl:pr-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          
          <div className="flex items-center space-x-2 rtl:space-x-reverse">
            <Filter className="w-5 h-5 text-gray-400" />
            <select
              value={selectedPlatform}
              onChange={(e) => setSelectedPlatform(e.target.value)}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">{t.allPlatforms}</option>
              {platforms.slice(1).map(platform => (
                <option key={platform} value={platform}>{platform}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Accounts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAccounts.map((account) => (
            <div key={account.id} className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 group">
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3 rtl:space-x-reverse">
                    <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-pink-500 rounded-xl flex items-center justify-center text-white font-bold">
                      {account.platform.charAt(0)}
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900">{account.platform}</h3>
                      <span className="text-blue-600 text-sm font-medium">{account.type}</span>
                    </div>
                  </div>
                  
                  <div className="text-right rtl:text-left">
                    <div className="text-2xl font-bold text-gray-900">
                      {formatPrice(account.price)}
                    </div>
                  </div>
                </div>

                <div className="space-y-3 mb-6">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">{t.duration}</span>
                    <span className="font-medium">{account.duration}</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">{t.stock}</span>
                    <div className="flex items-center space-x-1 rtl:space-x-reverse">
                      <Package className="w-4 h-4 text-green-500" />
                      <span className="font-medium text-green-600">
                        {account.stock} {t.pieces}
                      </span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">{t.delivery}</span>
                    <div className="flex items-center space-x-1 rtl:space-x-reverse">
                      <Clock className={`w-4 h-4 ${account.delivery === 'instant' ? 'text-green-500' : 'text-yellow-500'}`} />
                      <span className={`font-medium ${account.delivery === 'instant' ? 'text-green-600' : 'text-yellow-600'}`}>
                        {account.delivery === 'instant' ? t.instant : t.manual}
                      </span>
                    </div>
                  </div>
                </div>

                <button 
                  onClick={() => handlePurchase(account)}
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2 rtl:space-x-reverse"
                >
                  <span>{t.buyNow}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredAccounts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">
              {language === 'ar' ? 'لا توجد حسابات متطابقة مع البحث' : 'No accounts match your search'}
            </p>
          </div>
        )}
      </div>
    </section>
  )
}

export default AccountsStore
