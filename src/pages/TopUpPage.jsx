import React, { useState } from 'react'
import { Zap, Instagram, Video, Youtube, Facebook, Star, ArrowRight } from 'lucide-react'
import { useLanguage } from '../contexts/LanguageContext'
import { formatPrice } from '../lib/utils'

const TopUpPage = () => {
  const [selectedPlatform, setSelectedPlatform] = useState('tiktok')
  const [selectedPackage, setSelectedPackage] = useState(null)
  const [userId, setUserId] = useState('')
  const { language } = useLanguage()

  const texts = {
    ar: {
      title: 'شحن أرصدة المنصات',
      subtitle: 'اشحن حسابك على TikTok, Instagram, YouTube وغيرها',
      selectPlatform: 'اختر المنصة',
      selectPackage: 'اختر الباقة',
      userId: 'معرف المستخدم / اسم المستخدم',
      orderNow: 'اشحن الآن',
      instant: 'تسليم فوري',
      manual: 'معالجة يدوية',
      processing: 'وقت المعالجة:',
      minutes: 'دقيقة',
      hours: 'ساعة'
    },
    en: {
      title: 'Platform Balance Top-Up',
      subtitle: 'Top up your account on TikTok, Instagram, YouTube and more',
      selectPlatform: 'Select Platform',
      selectPackage: 'Select Package',
      userId: 'User ID / Username',
      orderNow: 'Top Up Now',
      instant: 'Instant Delivery',
      manual: 'Manual Processing',
      processing: 'Processing Time:',
      minutes: 'minutes',
      hours: 'hours'
    }
  }

  const t = texts[language]

  const platforms = [
    {
      id: 'tiktok',
      name: 'TikTok Coins',
      icon: Video,
      color: 'from-gray-900 to-gray-700',
      packages: [
        { id: 1, amount: 1000, price: 45, processing: 'instant', time: 5 },
        { id: 2, amount: 5000, price: 200, processing: 'instant', time: 10 },
        { id: 3, amount: 10000, price: 380, processing: 'manual', time: 1 },
        { id: 4, amount: 25000, price: 900, processing: 'manual', time: 2 }
      ]
    },
    {
      id: 'instagram',
      name: 'Instagram Boost',
      icon: Instagram,
      color: 'from-pink-500 to-purple-600',
      packages: [
        { id: 1, amount: 500, price: 35, processing: 'instant', time: 3 },
        { id: 2, amount: 2000, price: 120, processing: 'instant', time: 15 },
        { id: 3, amount: 5000, price: 280, processing: 'manual', time: 1 },
        { id: 4, amount: 10000, price: 520, processing: 'manual', time: 3 }
      ]
    },
    {
      id: 'youtube',
      name: 'YouTube Premium',
      icon: Youtube,
      color: 'from-red-600 to-red-700',
      packages: [
        { id: 1, amount: 1000, price: 60, processing: 'instant', time: 10 },
        { id: 2, amount: 5000, price: 250, processing: 'manual', time: 1 },
        { id: 3, amount: 10000, price: 450, processing: 'manual', time: 2 },
        { id: 4, amount: 25000, price: 1000, processing: 'manual', time: 4 }
      ]
    },
    {
      id: 'facebook',
      name: 'Facebook Stars',
      icon: Facebook,
      color: 'from-blue-600 to-blue-700',
      packages: [
        { id: 1, amount: 1000, price: 50, processing: 'instant', time: 5 },
        { id: 2, amount: 3000, price: 140, processing: 'instant', time: 15 },
        { id: 3, amount: 7000, price: 320, processing: 'manual', time: 1 },
        { id: 4, amount: 15000, price: 650, processing: 'manual', time: 2 }
      ]
    }
  ]

  const currentPlatform = platforms.find(p => p.id === selectedPlatform)

  const handleTopUp = () => {
    if (!selectedPackage || !userId.trim()) return
    
    const pkg = currentPlatform.packages.find(p => p.id === selectedPackage)
    const message = `سلام، بغيت نشحن ${currentPlatform.name} - الباقة: ${pkg.amount} - المعرف: ${userId} - السعر: ${formatPrice(pkg.price)}`
    const whatsappUrl = `https://wa.me/212753219510?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank')
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">{t.title}</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">{t.subtitle}</p>
        </div>

        {/* Platform Selection */}
        <div className="bg-white rounded-2xl p-6 shadow-sm mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">{t.selectPlatform}</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {platforms.map((platform) => (
              <button
                key={platform.id}
                onClick={() => {
                  setSelectedPlatform(platform.id)
                  setSelectedPackage(null)
                }}
                className={`p-4 rounded-xl border-2 transition-all duration-300 ${
                  selectedPlatform === platform.id
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className={`w-16 h-16 bg-gradient-to-r ${platform.color} rounded-xl flex items-center justify-center mx-auto mb-3`}>
                  <platform.icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-sm font-medium text-gray-900">
                  {platform.name}
                </div>
              </button>
            ))}
          </div>
        </div>

        {currentPlatform && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Packages */}
            <div className="lg:col-span-2">
              <h3 className="text-xl font-bold text-gray-900 mb-6">{t.selectPackage}</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {currentPlatform.packages.map((pkg) => (
                  <div
                    key={pkg.id}
                    onClick={() => setSelectedPackage(pkg.id)}
                    className={`bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer border-2 ${
                      selectedPackage === pkg.id
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-100 hover:border-gray-200'
                    }`}
                  >
                    <div className="text-center mb-4">
                      <div className={`w-16 h-16 bg-gradient-to-r ${currentPlatform.color} rounded-2xl flex items-center justify-center mx-auto mb-4`}>
                        <currentPlatform.icon className="w-8 h-8 text-white" />
                      </div>
                      
                      <div className="text-2xl font-bold text-gray-900 mb-1">
                        {pkg.amount.toLocaleString()}
                      </div>
                      <div className="text-gray-600">{currentPlatform.name}</div>
                    </div>

                    <div className="text-center mb-4">
                      <div className="text-3xl font-bold text-blue-600">
                        {formatPrice(pkg.price)}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">{t.processing}</span>
                        <div className={`flex items-center space-x-1 rtl:space-x-reverse ${
                          pkg.processing === 'instant' ? 'text-green-600' : 'text-yellow-600'
                        }`}>
                          <Zap className="w-4 h-4" />
                          <span>
                            {pkg.time} {pkg.processing === 'instant' ? t.minutes : t.hours}
                          </span>
                        </div>
                      </div>
                      
                      <div className={`text-center py-2 px-3 rounded-lg text-sm font-medium ${
                        pkg.processing === 'instant' 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {pkg.processing === 'instant' ? t.instant : t.manual}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Order Form */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-8">
                <h3 className="text-xl font-bold text-gray-900 mb-6">
                  {language === 'ar' ? 'إتمام الطلب' : 'Complete Order'}
                </h3>

                {selectedPackage && (
                  <>
                    {(() => {
                      const pkg = currentPlatform.packages.find(p => p.id === selectedPackage)
                      return (
                        <div className="mb-6">
                          <div className="bg-gray-50 rounded-xl p-4 mb-4">
                            <div className="flex items-center space-x-3 rtl:space-x-reverse mb-3">
                              <div className={`w-12 h-12 bg-gradient-to-r ${currentPlatform.color} rounded-lg flex items-center justify-center`}>
                                <currentPlatform.icon className="w-6 h-6 text-white" />
                              </div>
                              <div>
                                <div className="font-semibold text-gray-900">{currentPlatform.name}</div>
                                <div className="text-blue-600">{pkg.amount.toLocaleString()}</div>
                              </div>
                            </div>
                            <div className="text-2xl font-bold text-center text-gray-900">
                              {formatPrice(pkg.price)}
                            </div>
                          </div>

                          <div className="mb-4">
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              {t.userId}
                            </label>
                            <input
                              type="text"
                              value={userId}
                              onChange={(e) => setUserId(e.target.value)}
                              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                              placeholder="@username or ID"
                            />
                          </div>

                          <button
                            onClick={handleTopUp}
                            disabled={!userId.trim()}
                            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center space-x-2 rtl:space-x-reverse"
                          >
                            <span>{t.orderNow}</span>
                            <ArrowRight className="w-4 h-4" />
                          </button>
                        </div>
                      )
                    })()}
                  </>
                )}

                {!selectedPackage && (
                  <div className="text-center py-8 text-gray-500">
                    <Star className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                    <p>{language === 'ar' ? 'اختر باقة للمتابعة' : 'Select a package to continue'}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default TopUpPage
