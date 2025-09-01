import React, { useState } from 'react'
import { Instagram, Facebook, Twitter, Video, Youtube, Users, Heart, Eye, MessageCircle } from 'lucide-react'
import { useLanguage } from '../contexts/LanguageContext'
import { smmServices } from '../lib/data'
import { formatPrice } from '../lib/utils'

const SMMServicesPage = () => {
  const [selectedPlatform, setSelectedPlatform] = useState('Instagram')
  const [selectedService, setSelectedService] = useState('followers')
  const { language } = useLanguage()

  const texts = {
    ar: {
      title: 'خدمات التسويق الرقمي SMM',
      subtitle: 'زيادة متابعينك ومشاهداتك وتفاعلك على جميع منصات التواصل الاجتماعي',
      selectPlatform: 'اختر المنصة',
      selectService: 'اختر الخدمة',
      amount: 'الكمية',
      price: 'السعر',
      orderNow: 'اطلب الآن',
      realQuality: 'جودة حقيقية',
      fastDelivery: 'تسليم سريع',
      support: 'دعم مستمر',
      services: {
        followers: 'متابعين',
        likes: 'إعجابات',
        views: 'مشاهدات',
        comments: 'تعليقات'
      },
      platforms: {
        Instagram: 'انستغرام',
        Facebook: 'فيسبوك',
        Twitter: 'تويتر',
        TikTok: 'تيك توك',
        YouTube: 'يوتيوب'
      }
    },
    en: {
      title: 'SMM Digital Marketing Services',
      subtitle: 'Increase your followers, views and engagement on all social media platforms',
      selectPlatform: 'Select Platform',
      selectService: 'Select Service',
      amount: 'Amount',
      price: 'Price',
      orderNow: 'Order Now',
      realQuality: 'Real Quality',
      fastDelivery: 'Fast Delivery',
      support: 'Ongoing Support',
      services: {
        followers: 'Followers',
        likes: 'Likes',
        views: 'Views',
        comments: 'Comments'
      },
      platforms: {
        Instagram: 'Instagram',
        Facebook: 'Facebook',
        Twitter: 'Twitter',
        TikTok: 'TikTok',
        YouTube: 'YouTube'
      }
    }
  }

  const t = texts[language]

  const platforms = [
    { name: 'Instagram', icon: Instagram, color: 'from-pink-500 to-purple-600' },
    { name: 'Facebook', icon: Facebook, color: 'from-blue-600 to-blue-700' },
    { name: 'Twitter', icon: Twitter, color: 'from-blue-400 to-blue-500' },
    { name: 'TikTok', icon: Video, color: 'from-gray-900 to-gray-700' },
    { name: 'YouTube', icon: Youtube, color: 'from-red-600 to-red-700' }
  ]

  const serviceTypes = [
    { key: 'followers', icon: Users, label: t.services.followers },
    { key: 'likes', icon: Heart, label: t.services.likes },
    { key: 'views', icon: Eye, label: t.services.views },
    { key: 'comments', icon: MessageCircle, label: t.services.comments }
  ]

  const packages = [
    { amount: 1000, price: 50, popular: false },
    { amount: 5000, price: 200, popular: true },
    { amount: 10000, price: 350, popular: false },
    { amount: 25000, price: 800, popular: false },
    { amount: 50000, price: 1400, popular: false },
    { amount: 100000, price: 2500, popular: false }
  ]

  const handleOrder = (pkg) => {
    const message = `سلام، بغيت نطلب ${pkg.amount} ${t.services[selectedService]} لـ ${t.platforms[selectedPlatform]} - السعر: ${formatPrice(pkg.price)}`
    const whatsappUrl = `https://wa.me/212753219510?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank')
  }

  const currentPlatform = platforms.find(p => p.name === selectedPlatform)

  return (
    <div className="min-h-screen bg-gray-50 pt-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">{t.title}</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">{t.subtitle}</p>
        </div>

        {/* Platform Selection */}
        <div className="bg-white rounded-2xl p-6 shadow-sm mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">{t.selectPlatform}</h3>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {platforms.map((platform) => (
              <button
                key={platform.name}
                onClick={() => setSelectedPlatform(platform.name)}
                className={`p-4 rounded-xl border-2 transition-all duration-300 ${
                  selectedPlatform === platform.name
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className={`w-12 h-12 bg-gradient-to-r ${platform.color} rounded-lg flex items-center justify-center mx-auto mb-2`}>
                  <platform.icon className="w-6 h-6 text-white" />
                </div>
                <div className="text-sm font-medium text-gray-900">
                  {t.platforms[platform.name]}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Service Selection */}
        <div className="bg-white rounded-2xl p-6 shadow-sm mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">{t.selectService}</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {serviceTypes.map((service) => (
              <button
                key={service.key}
                onClick={() => setSelectedService(service.key)}
                className={`p-4 rounded-xl border-2 transition-all duration-300 ${
                  selectedService === service.key
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <service.icon className={`w-8 h-8 mx-auto mb-2 ${
                  selectedService === service.key ? 'text-blue-600' : 'text-gray-600'
                }`} />
                <div className="text-sm font-medium text-gray-900">
                  {service.label}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Packages */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {packages.map((pkg, index) => (
            <div
              key={index}
              className={`bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border-2 ${
                pkg.popular ? 'border-blue-500 relative' : 'border-gray-100'
              }`}
            >
              {pkg.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <span className="bg-blue-500 text-white px-4 py-1 rounded-full text-sm font-medium">
                    {language === 'ar' ? 'الأكثر طلباً' : 'Most Popular'}
                  </span>
                </div>
              )}
              
              <div className="p-6">
                <div className="text-center mb-6">
                  <div className={`w-16 h-16 bg-gradient-to-r ${currentPlatform?.color} rounded-2xl flex items-center justify-center mx-auto mb-4`}>
                    {currentPlatform && <currentPlatform.icon className="w-8 h-8 text-white" />}
                  </div>
                  
                  <div className="text-2xl font-bold text-gray-900 mb-1">
                    {pkg.amount.toLocaleString()}
                  </div>
                  <div className="text-gray-600">
                    {t.services[selectedService]} {t.platforms[selectedPlatform]}
                  </div>
                </div>

                <div className="text-center mb-6">
                  <div className="text-3xl font-bold text-blue-600">
                    {formatPrice(pkg.price)}
                  </div>
                </div>

                <div className="space-y-3 mb-6">
                  <div className="flex items-center text-green-600 text-sm">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-2 rtl:mr-0 rtl:ml-2"></div>
                    {t.realQuality}
                  </div>
                  <div className="flex items-center text-blue-600 text-sm">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mr-2 rtl:mr-0 rtl:ml-2"></div>
                    {t.fastDelivery}
                  </div>
                  <div className="flex items-center text-purple-600 text-sm">
                    <div className="w-2 h-2 bg-purple-500 rounded-full mr-2 rtl:mr-0 rtl:ml-2"></div>
                    {t.support}
                  </div>
                </div>

                <button
                  onClick={() => handleOrder(pkg)}
                  className={`w-full py-3 rounded-xl font-semibold transition-all duration-300 ${
                    pkg.popular
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:shadow-lg transform hover:scale-105'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {t.orderNow}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default SMMServicesPage
