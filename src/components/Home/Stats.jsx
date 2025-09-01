import React from 'react'
import { Users, ShoppingCart, Star, Clock } from 'lucide-react'
import { useLanguage } from '../../contexts/LanguageContext'

const Stats = () => {
  const { language } = useLanguage()

  const stats = {
    ar: [
      {
        icon: Users,
        number: '15,000+',
        label: 'عميل سعيد',
        color: 'from-blue-500 to-blue-600'
      },
      {
        icon: ShoppingCart,
        number: '50,000+',
        label: 'طلب مكتمل',
        color: 'from-green-500 to-green-600'
      },
      {
        icon: Star,
        number: '4.9/5',
        label: 'تقييم العملاء',
        color: 'from-yellow-500 to-orange-500'
      },
      {
        icon: Clock,
        number: '24/7',
        label: 'دعم فني',
        color: 'from-purple-500 to-purple-600'
      }
    ],
    en: [
      {
        icon: Users,
        number: '15,000+',
        label: 'Happy Clients',
        color: 'from-blue-500 to-blue-600'
      },
      {
        icon: ShoppingCart,
        number: '50,000+',
        label: 'Orders Completed',
        color: 'from-green-500 to-green-600'
      },
      {
        icon: Star,
        number: '4.9/5',
        label: 'Customer Rating',
        color: 'from-yellow-500 to-orange-500'
      },
      {
        icon: Clock,
        number: '24/7',
        label: 'Support',
        color: 'from-purple-500 to-purple-600'
      }
    ]
  }

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats[language].map((stat, index) => (
            <div key={index} className="text-center group">
              <div className={`w-20 h-20 bg-gradient-to-r ${stat.color} rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <stat.icon className="w-10 h-10 text-white" />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">
                {stat.number}
              </div>
              <div className="text-gray-600 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Stats
