import React from 'react'
import { BarChart } from 'lucide-react'
import { useLanguage } from '../../contexts/LanguageContext'

const AnalyticsView = () => {
  const { language } = useLanguage()
  const t = {
    ar: {
      title: 'الإحصائيات المتقدمة',
      desc: 'هذا القسم قيد التطوير وسيوفر تحليلات معمقة لأداء المنصة.'
    },
    en: {
      title: 'Advanced Analytics',
      desc: 'This section is under development and will provide in-depth analysis of platform performance.'
    }
  }[language]

  return (
    <div className="bg-white rounded-2xl shadow-sm p-6">
      <div className="text-center py-12">
        <BarChart className="w-16 h-16 mx-auto mb-4 text-gray-300" />
        <h3 className="text-2xl font-bold text-gray-900 mb-2">{t.title}</h3>
        <p className="text-gray-600 max-w-md mx-auto">{t.desc}</p>
      </div>
    </div>
  )
}

export default AnalyticsView
