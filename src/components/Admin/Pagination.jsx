import React from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useLanguage } from '../../contexts/LanguageContext'

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  const { language } = useLanguage()

  const t = {
    ar: {
      prev: 'السابق',
      next: 'التالي',
      pageOf: `صفحة ${currentPage} من ${totalPages}`
    },
    en: {
      prev: 'Previous',
      next: 'Next',
      pageOf: `Page ${currentPage} of ${totalPages}`
    }
  }[language]

  const handlePrev = () => {
    if (currentPage > 1) {
      onPageChange(currentPage - 1)
    }
  }

  const handleNext = () => {
    if (currentPage < totalPages) {
      onPageChange(currentPage + 1)
    }
  }

  if (totalPages <= 1) return null

  return (
    <div className="flex items-center justify-between mt-6">
      <button
        onClick={handlePrev}
        disabled={currentPage === 1}
        className="flex items-center space-x-2 rtl:space-x-reverse px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <ChevronLeft className="w-4 h-4" />
        <span>{t.prev}</span>
      </button>

      <span className="text-sm text-gray-700">
        {t.pageOf}
      </span>

      <button
        onClick={handleNext}
        disabled={currentPage === totalPages}
        className="flex items-center space-x-2 rtl:space-x-reverse px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <span>{t.next}</span>
        <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  )
}

export default Pagination
