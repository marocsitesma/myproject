import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Globe, Users, Gamepad2, CreditCard, Zap, Star, ArrowRight } from 'lucide-react'
import { useLanguage } from '../../contexts/LanguageContext'

const ServicesOverview = () => {
  const { language } = useLanguage()
  const navigate = useNavigate()

  const services = {
    ar: [
      {
        icon: Globe,
        title: 'تطوير المواقع',
        description: 'مواقع ويب احترافية ومتاجر إلكترونية مع تصميم مخصص',
        color: 'from-blue-500 to-blue-600',
        path: '/#websites'
      },
      {
        icon: Star,
        title: 'الحسابات المدفوعة',
        description: 'Netflix, Spotify, Disney+ وجميع المنصات بأفضل الأسعار',
        color: 'from-red-500 to-pink-600',
        path: '/#accounts'
      },
      {
        icon: Gamepad2,
        title: 'حسابات الألعاب',
        description: 'Free Fire, PUBG, Valorant برتب عالية وسكنز نادرة',
        color: 'from-purple-500 to-purple-600',
        path: '/gaming'
      },
      {
        icon: Users,
        title: 'خدمات SMM',
        description: 'متابعين، لايكات، مشاهدات حقيقية لجميع المنصات',
        color: 'from-green-500 to-green-600',
        path: '/smm'
      },
      {
        icon: CreditCard,
        title: 'الأرصدة الرقمية',
        description: 'USDT, PayPal, بطاقات جوجل وأبل بأسعار مميزة',
        color: 'from-yellow-500 to-orange-500',
        path: '/credits'
      },
      {
        icon: Zap,
        title: 'الأدوات المدفوعة',
        description: 'Canva Pro, ChatGPT Plus, Adobe مع اشتراكات شهرية',
        color: 'from-indigo-500 to-purple-500',
        path: '/tools'
      }
    ],
    en: [
      {
        icon: Globe,
        title: 'Website Development',
        description: 'Professional websites and e-commerce stores with custom design',
        color: 'from-blue-500 to-blue-600',
        path: '/#websites'
      },
      {
        icon: Star,
        title: 'Premium Accounts',
        description: 'Netflix, Spotify, Disney+ and all platforms at best prices',
        color: 'from-red-500 to-pink-600',
        path: '/#accounts'
      },
      {
        icon: Gamepad2,
        title: 'Gaming Accounts',
        description: 'Free Fire, PUBG, Valorant with high ranks and rare skins',
        color: 'from-purple-500 to-purple-600',
        path: '/gaming'
      },
      {
        icon: Users,
        title: 'SMM Services',
        description: 'Real followers, likes, views for all social platforms',
        color: 'from-green-500 to-green-600',
        path: '/smm'
      },
      {
        icon: CreditCard,
        title: 'Digital Credits',
        description: 'USDT, PayPal, Google & Apple cards at great prices',
        color: 'from-yellow-500 to-orange-500',
        path: '/credits'
      },
      {
        icon: Zap,
        title: 'Premium Tools',
        description: 'Canva Pro, ChatGPT Plus, Adobe with monthly subscriptions',
        color: 'from-indigo-500 to-purple-500',
        path: '/tools'
      }
    ]
  }

  const handleServiceClick = (path) => {
    if (path.startsWith('/#')) {
      const element = document.querySelector(path.substring(1))
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
      }
    } else {
      navigate(path)
    }
  }

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            {language === 'ar' ? 'خدماتنا المميزة' : 'Our Premium Services'}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {language === 'ar' 
              ? 'نقدم مجموعة شاملة من الخدمات الرقمية عالية الجودة لتلبية جميع احتياجاتك'
              : 'We offer a comprehensive range of high-quality digital services to meet all your needs'
            }
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services[language].map((service, index) => (
            <div
              key={index}
              onClick={() => handleServiceClick(service.path)}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer group border border-gray-100 hover:border-gray-200"
            >
              <div className={`w-16 h-16 bg-gradient-to-r ${service.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <service.icon className="w-8 h-8 text-white" />
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {service.title}
              </h3>
              
              <p className="text-gray-600 mb-4 leading-relaxed">
                {service.description}
              </p>
              
              <div className="flex items-center text-blue-600 font-medium group-hover:text-blue-700">
                <span className="ml-2 rtl:ml-0 rtl:mr-2">
                  {language === 'ar' ? 'اكتشف المزيد' : 'Learn More'}
                </span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ServicesOverview
