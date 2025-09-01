import React, { createContext, useContext, useState, useEffect } from 'react'

const LanguageContext = createContext()

export const useLanguage = () => {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider')
  }
  return context
}

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState('ar')
  const [direction, setDirection] = useState('rtl')

  useEffect(() => {
    const savedLang = localStorage.getItem('language') || 'ar'
    setLanguage(savedLang)
    setDirection(savedLang === 'ar' ? 'rtl' : 'ltr')
    document.documentElement.dir = savedLang === 'ar' ? 'rtl' : 'ltr'
    document.documentElement.lang = savedLang
  }, [])

  const toggleLanguage = () => {
    const newLang = language === 'ar' ? 'en' : 'ar'
    const newDir = newLang === 'ar' ? 'rtl' : 'ltr'
    
    setLanguage(newLang)
    setDirection(newDir)
    
    document.documentElement.dir = newDir
    document.documentElement.lang = newLang
    localStorage.setItem('language', newLang)
  }

  return (
    <LanguageContext.Provider value={{ 
      language, 
      direction, 
      toggleLanguage,
      isRTL: language === 'ar'
    }}>
      {children}
    </LanguageContext.Provider>
  )
}
