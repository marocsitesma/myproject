import React from 'react'
import { Link } from 'react-router-dom'
import { Frown, ArrowRight } from 'lucide-react'
import { useLanguage } from '../contexts/LanguageContext'

const NotFoundPage = () => {
  const { language } = useLanguage()

  const texts = {
    ar: {
      title: '404 - الصفحة غير موجودة',
      message: 'عذراً، الصفحة التي تبحث عنها غير موجودة أو تم حذفها.',
      button: 'العودة إلى الرئيسية'
    },
    en: {
      title: '404 - Page Not Found',
      message: 'Sorry, the page you are looking for does not exist or has been moved.',
      button: 'Go back to Home'
    }
  }

  const t = texts[language]

  return (
    <div className="min-h-[60vh] flex items-center justify-center bg-gray-50">
      <div className="text-center p-8">
        <Frown className="w-24 h-24 mx-auto mb-6 text-blue-400" />
        <h1 className="text-4xl font-bold text-gray-900 mb-4">{t.title}</h1>
        <p className="text-xl text-gray-600 mb-8 max-w-md mx-auto">{t.message}</p>
        <Link
          to="/"
          className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:shadow-lg transform hover:scale-105 transition-all duration-300 inline-flex items-center space-x-2 rtl:space-x-reverse"
        >
          <span>{t.button}</span>
          <ArrowRight className="w-5 h-5" />
        </Link>
      </div>
    </div>
  )
}

export default NotFoundPage
