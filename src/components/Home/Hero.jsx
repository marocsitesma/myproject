import React from 'react'
import { ArrowRight, Star, Users, CheckCircle } from 'lucide-react'
import { useLanguage } from '../../contexts/LanguageContext'

const Hero = () => {
  const { language } = useLanguage()

  const texts = {
    ar: {
      title: 'منصة مغربية رائدة للخدمات الرقمية',
      subtitle: 'احصل على جميع الخدمات الرقمية التي تحتاجها: مواقع ويب احترافية، حسابات بريميوم، حسابات ألعاب، وأكثر بكثير',
      cta: 'ابدأ الآن',
      stats: [
        { label: 'عميل راضي', value: '5000+' },
        { label: 'خدمة مكتملة', value: '12000+' },
        { label: 'سنوات خبرة', value: '7+' }
      ],
      features: [
        'دعم فني 24/7',
        'ضمان الجودة',
        'أسعار تنافسية',
        'تسليم سريع'
      ]
    },
    en: {
      title: 'Leading Moroccan Platform for Digital Services',
      subtitle: 'Get all the digital services you need: professional websites, premium accounts, gaming accounts, and much more',
      cta: 'Get Started',
      stats: [
        { label: 'Happy Clients', value: '5000+' },
        { label: 'Completed Services', value: '12000+' },
        { label: 'Years Experience', value: '7+' }
      ],
      features: [
        '24/7 Support',
        'Quality Guarantee',
        'Competitive Prices',
        'Fast Delivery'
      ]
    }
  }

  const t = texts[language]

  return (
    <section id="home" className="relative bg-gradient-to-br from-blue-50 via-white to-purple-50 py-20">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          {/* Content */}
          <div className="flex-1 text-center lg:text-right rtl:lg:text-left">
            <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                {t.title}
              </span>
            </h1>
            
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto lg:mx-0">
              {t.subtitle}
            </p>

            {/* Features */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {t.features.map((feature, index) => (
                <div key={index} className="flex items-center space-x-2 rtl:space-x-reverse">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                  <span className="text-gray-700">{feature}</span>
                </div>
              ))}
            </div>

            <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:shadow-lg transform hover:scale-105 transition-all duration-300 inline-flex items-center space-x-2 rtl:space-x-reverse">
              <span>{t.cta}</span>
              <ArrowRight className="w-5 h-5" />
            </button>

            {/* Stats */}
            <div className="flex flex-wrap justify-center lg:justify-start rtl:lg:justify-end gap-8 mt-12">
              {t.stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl font-bold text-blue-600">{stat.value}</div>
                  <div className="text-gray-600">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Visual */}
          <div className="flex-1">
            <div className="relative">
              <div className="bg-white rounded-2xl shadow-2xl p-8 transform rotate-3 hover:rotate-0 transition-transform duration-500">
                <div className="space-y-4">
                  <div className="flex items-center space-x-3 rtl:space-x-reverse">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Star className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">
                        {language === 'ar' ? 'خدمات مميزة' : 'Premium Services'}
                      </h3>
                      <p className="text-gray-600 text-sm">
                        {language === 'ar' ? 'جودة عالية وسرعة تسليم' : 'High quality & fast delivery'}
                      </p>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="flex items-center space-x-3 rtl:space-x-reverse">
                        <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                          <CheckCircle className="w-4 h-4 text-white" />
                        </div>
                        <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
                            style={{ width: `${90 - i * 20}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="absolute -bottom-4 -right-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white p-4 rounded-xl shadow-lg">
                <div className="flex items-center space-x-2 rtl:space-x-reverse">
                  <Users className="w-5 h-5" />
                  <span className="font-semibold">
                    {language === 'ar' ? '24/7 دعم' : '24/7 Support'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
