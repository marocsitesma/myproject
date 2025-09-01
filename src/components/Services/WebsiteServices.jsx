import React from 'react'
import { Globe, Zap, Shield, Clock, ArrowRight } from 'lucide-react'
import { useLanguage } from '../../contexts/LanguageContext'
import { websiteServices } from '../../lib/data'
import { formatPrice } from '../../lib/utils'

const WebsiteServices = () => {
  const { language } = useLanguage()

  const texts = {
    ar: {
      title: 'خدمات تطوير المواقع',
      subtitle: 'مواقع ويب احترافية مصممة خصيصاً لتلبية احتياجاتك',
      orderNow: 'اطلب الآن',
      features: 'المميزات:',
      starting: 'يبدأ من'
    },
    en: {
      title: 'Website Development Services',
      subtitle: 'Professional websites designed specifically to meet your needs',
      orderNow: 'Order Now',
      features: 'Features:',
      starting: 'Starting from'
    }
  }

  const t = texts[language]

  const handleWhatsAppOrder = (service) => {
    const message = `سلام، بغيت نطلب خدمة: ${service.title} - السعر: ${formatPrice(service.price)}`
    const whatsappUrl = `https://wa.me/212753219510?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank')
  }

  return (
    <section id="websites" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">{t.title}</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">{t.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {websiteServices.map((service) => (
            <div key={service.id} className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 group border border-gray-100">
              <div className="relative overflow-hidden rounded-t-2xl">
                <img 
                  src={service.image} 
                  alt={language === 'ar' ? service.title : service.titleEn}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {language === 'ar' ? service.title : service.titleEn}
                </h3>
                
                <div className="mb-4">
                  <span className="text-2xl font-bold text-blue-600">
                    {formatPrice(service.price)}
                  </span>
                  <span className="text-gray-500 text-sm mr-2 rtl:mr-0 rtl:ml-2">
                    {t.starting}
                  </span>
                </div>

                <div className="mb-6">
                  <h4 className="font-semibold text-gray-700 mb-2">{t.features}</h4>
                  <ul className="space-y-1">
                    {(language === 'ar' ? service.features : service.featuresEn).map((feature, index) => (
                      <li key={index} className="flex items-center space-x-2 rtl:space-x-reverse text-gray-600">
                        <div className="w-1.5 h-1.5 bg-blue-600 rounded-full"></div>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button 
                  onClick={() => handleWhatsAppOrder(service)}
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2 rtl:space-x-reverse"
                >
                  <span>{t.orderNow}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Process Steps */}
        <div className="mt-16 bg-gray-50 rounded-2xl p-8">
          <h3 className="text-2xl font-bold text-center text-gray-900 mb-8">
            {language === 'ar' ? 'كيف نعمل' : 'How We Work'}
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              {
                icon: Globe,
                title: language === 'ar' ? 'استشارة مجانية' : 'Free Consultation',
                desc: language === 'ar' ? 'نناقش احتياجاتك ومتطلباتك' : 'We discuss your needs and requirements'
              },
              {
                icon: Zap,
                title: language === 'ar' ? 'تصميم مخصص' : 'Custom Design',
                desc: language === 'ar' ? 'نصمم موقعك حسب هويتك البصرية' : 'We design your site according to your brand'
              },
              {
                icon: Shield,
                title: language === 'ar' ? 'تطوير آمن' : 'Secure Development',
                desc: language === 'ar' ? 'نطور موقعك بأعلى معايير الأمان' : 'We develop with highest security standards'
              },
              {
                icon: Clock,
                title: language === 'ar' ? 'تسليم سريع' : 'Fast Delivery',
                desc: language === 'ar' ? 'نسلم موقعك في الوقت المحدد' : 'We deliver on time as promised'
              }
            ].map((step, index) => (
              <div key={index} className="text-center">
                <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <step.icon className="w-8 h-8 text-blue-600" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">{step.title}</h4>
                <p className="text-gray-600 text-sm">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default WebsiteServices
