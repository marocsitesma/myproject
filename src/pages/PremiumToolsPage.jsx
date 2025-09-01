import React, { useState } from 'react'
import { Star, Crown, Zap, Check, ArrowRight } from 'lucide-react'
import { useLanguage } from '../contexts/LanguageContext'
import { premiumTools } from '../lib/data'
import { formatPrice } from '../lib/utils'

const PremiumToolsPage = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('monthly')
  const { language } = useLanguage()

  const texts = {
    ar: {
      title: 'اشتراكات الأدوات المدفوعة',
      subtitle: 'احصل على أفضل الأدوات والتطبيقات المدفوعة بأسعار مخفضة',
      monthly: 'شهرياً',
      yearly: 'سنوياً',
      subscribe: 'اشترك الآن',
      popular: 'الأشهر',
      features: 'المميزات',
      autoRenewal: 'تجديد تلقائي',
      instantAccess: 'وصول فوري',
      fullFeatures: 'جميع المميزات',
      support: 'دعم فني',
      savePercent: 'وفر {percent}%'
    },
    en: {
      title: 'Premium Tools Subscriptions',
      subtitle: 'Get the best premium tools and apps at discounted prices',
      monthly: 'Monthly',
      yearly: 'Yearly',
      subscribe: 'Subscribe Now',
      popular: 'Popular',
      features: 'Features',
      autoRenewal: 'Auto Renewal',
      instantAccess: 'Instant Access',
      fullFeatures: 'Full Features',
      support: 'Support',
      savePercent: 'Save {percent}%'
    }
  }

  const t = texts[language]

  const tools = [
    {
      id: 1,
      name: 'Canva Pro',
      icon: '🎨',
      color: 'from-purple-500 to-pink-500',
      monthlyPrice: 45,
      yearlyPrice: 450,
      popular: true,
      features: [
        'قوالب مميزة غير محدودة',
        'خلفيات شفافة',
        'تحميل بجودة عالية',
        'تخزين سحابي 1TB',
        'أدوات الذكي الاصطناعي'
      ],
      featuresEn: [
        'Unlimited premium templates',
        'Transparent backgrounds',
        'High-quality downloads',
        '1TB cloud storage',
        'AI-powered tools'
      ]
    },
    {
      id: 2,
      name: 'ChatGPT Plus',
      icon: '🤖',
      color: 'from-green-500 to-teal-500',
      monthlyPrice: 80,
      yearlyPrice: 800,
      popular: true,
      features: [
        'GPT-4 نموذج متقدم',
        'استجابة أسرع',
        'أولوية في الوصول',
        'ميزات حصرية',
        'إنشاء الصور DALL-E'
      ],
      featuresEn: [
        'Advanced GPT-4 model',
        'Faster response times',
        'Priority access',
        'Exclusive features',
        'DALL-E image generation'
      ]
    },
    {
      id: 3,
      name: 'Adobe Creative Cloud',
      icon: '🎥',
      color: 'from-red-500 to-orange-500',
      monthlyPrice: 120,
      yearlyPrice: 1200,
      popular: false,
      features: [
        'جميع تطبيقات Adobe',
        'Photoshop & Illustrator',
        'Premiere Pro & After Effects',
        'تخزين سحابي 100GB',
        'خطوط Adobe مجانية'
      ],
      featuresEn: [
        'All Adobe apps',
        'Photoshop & Illustrator',
        'Premiere Pro & After Effects',
        '100GB cloud storage',
        'Free Adobe Fonts'
      ]
    },
    {
      id: 4,
      name: 'Notion Pro',
      icon: '📝',
      color: 'from-gray-700 to-gray-900',
      monthlyPrice: 35,
      yearlyPrice: 350,
      popular: false,
      features: [
        'مساحة عمل غير محدودة',
        'مشاركة مع فرق كبيرة',
        'تاريخ الإصدارات',
        'دعم الملفات الكبيرة',
        'دمج مع التطبيقات'
      ],
      featuresEn: [
        'Unlimited workspace',
        'Share with large teams',
        'Version history',
        'Large file support',
        'App integrations'
      ]
    },
    {
      id: 5,
      name: 'Figma Professional',
      icon: '🎯',
      color: 'from-blue-500 to-purple-500',
      monthlyPrice: 60,
      yearlyPrice: 600,
      popular: false,
      features: [
        'مشاريع غير محدودة',
        'تعاون الفريق',
        'تاريخ الإصدارات',
        'مكونات متقدمة',
        'مكتبات التصميم'
      ],
      featuresEn: [
        'Unlimited projects',
        'Team collaboration',
        'Version history',
        'Advanced components',
        'Design libraries'
      ]
    },
    {
      id: 6,
      name: 'Grammarly Premium',
      icon: '✍️',
      color: 'from-green-600 to-blue-600',
      monthlyPrice: 40,
      yearlyPrice: 400,
      popular: false,
      features: [
        'تصحيح نحوي متقدم',
        'اقتراحات الأسلوب',
        'كشف الانتحال',
        'تحسين النبرة',
        'دعم جميع المنصات'
      ],
      featuresEn: [
        'Advanced grammar check',
        'Style suggestions',
        'Plagiarism detection',
        'Tone enhancement',
        'All platform support'
      ]
    }
  ]

  const getPrice = (tool, period) => {
    return period === 'monthly' ? tool.monthlyPrice : tool.yearlyPrice
  }

  const getSavingsPercent = (tool) => {
    const monthlyTotal = tool.monthlyPrice * 12
    const savings = ((monthlyTotal - tool.yearlyPrice) / monthlyTotal) * 100
    return Math.round(savings)
  }

  const handleSubscribe = (tool) => {
    const price = getPrice(tool, selectedPeriod)
    const period = selectedPeriod === 'monthly' ? 'شهري' : 'سنوي'
    const message = `سلام، بغيت نشترك في ${tool.name} - الاشتراك: ${period} - السعر: ${formatPrice(price)}`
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

        {/* Period Toggle */}
        <div className="flex justify-center mb-12">
          <div className="bg-white rounded-xl p-1 shadow-sm">
            <button
              onClick={() => setSelectedPeriod('monthly')}
              className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                selectedPeriod === 'monthly'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {t.monthly}
            </button>
            <button
              onClick={() => setSelectedPeriod('yearly')}
              className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 relative ${
                selectedPeriod === 'yearly'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {t.yearly}
              <span className="absolute -top-2 -right-2 bg-green-500 text-white text-xs px-2 py-1 rounded-full">
                -20%
              </span>
            </button>
          </div>
        </div>

        {/* Tools Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {tools.map((tool) => (
            <div
              key={tool.id}
              className={`bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border-2 ${
                tool.popular ? 'border-blue-500 relative' : 'border-gray-100'
              }`}
            >
              {tool.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 z-10">
                  <span className="bg-blue-500 text-white px-4 py-1 rounded-full text-sm font-medium flex items-center space-x-1 rtl:space-x-reverse">
                    <Crown className="w-4 h-4" />
                    <span>{t.popular}</span>
                  </span>
                </div>
              )}

              {/* Header */}
              <div className={`bg-gradient-to-r ${tool.color} p-6 text-white text-center`}>
                <div className="text-4xl mb-2">{tool.icon}</div>
                <h3 className="text-xl font-bold mb-2">{tool.name}</h3>
                <div className="flex items-center justify-center space-x-2 rtl:space-x-reverse">
                  <div className="text-3xl font-bold">
                    {formatPrice(getPrice(tool, selectedPeriod))}
                  </div>
                  <div className="text-sm opacity-80">
                    /{selectedPeriod === 'monthly' ? t.monthly : t.yearly}
                  </div>
                </div>
                
                {selectedPeriod === 'yearly' && (
                  <div className="mt-2 text-sm bg-white/20 rounded-full px-3 py-1 inline-block">
                    {t.savePercent.replace('{percent}', getSavingsPercent(tool))}
                  </div>
                )}
              </div>

              <div className="p-6">
                {/* Features */}
                <div className="mb-6">
                  <h4 className="font-semibold text-gray-700 mb-3">{t.features}:</h4>
                  <ul className="space-y-2">
                    {(language === 'ar' ? tool.features : tool.featuresEn).map((feature, index) => (
                      <li key={index} className="flex items-start space-x-2 rtl:space-x-reverse text-sm text-gray-600">
                        <Check className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Benefits */}
                <div className="grid grid-cols-2 gap-3 mb-6 text-xs">
                  <div className="flex items-center space-x-1 rtl:space-x-reverse text-green-600">
                    <Zap className="w-3 h-3" />
                    <span>{t.instantAccess}</span>
                  </div>
                  <div className="flex items-center space-x-1 rtl:space-x-reverse text-blue-600">
                    <Star className="w-3 h-3" />
                    <span>{t.fullFeatures}</span>
                  </div>
                </div>

                <button
                  onClick={() => handleSubscribe(tool)}
                  className={`w-full py-3 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center space-x-2 rtl:space-x-reverse ${
                    tool.popular
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:shadow-lg transform hover:scale-105'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <span>{t.subscribe}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default PremiumToolsPage
