import React, { useState } from 'react'
import { CreditCard, DollarSign, Gift, Zap, ArrowRight, Shield, Clock } from 'lucide-react'
import { useLanguage } from '../contexts/LanguageContext'
import { formatPrice } from '../lib/utils'

const CreditsPage = () => {
  const [selectedType, setSelectedType] = useState('usdt')
  const { language } = useLanguage()

  const texts = {
    ar: {
      title: 'الأرصدة الرقمية والبطاقات',
      subtitle: 'اشتري وبيع الأرصدة الرقمية بأفضل الأسعار',
      buy: 'شراء',
      sell: 'بيع',
      amount: 'المبلغ',
      rate: 'السعر',
      orderNow: 'اطلب الآن',
      minOrder: 'الحد الأدنى:',
      maxOrder: 'الحد الأقصى:',
      processing: 'وقت المعالجة:',
      instant: 'فوري',
      manual: '1-24 ساعة',
      features: {
        bestRates: 'أفضل الأسعار',
        secure: 'آمن ومضمون',
        fast: 'تسليم سريع',
        support: 'دعم 24/7'
      }
    },
    en: {
      title: 'Digital Credits & Gift Cards',
      subtitle: 'Buy and sell digital credits at the best rates',
      buy: 'Buy',
      sell: 'Sell',
      amount: 'Amount',
      rate: 'Rate',
      orderNow: 'Order Now',
      minOrder: 'Min Order:',
      maxOrder: 'Max Order:',
      processing: 'Processing Time:',
      instant: 'Instant',
      manual: '1-24 hours',
      features: {
        bestRates: 'Best Rates',
        secure: 'Safe & Secure',
        fast: 'Fast Delivery',
        support: '24/7 Support'
      }
    }
  }

  const t = texts[language]

  const creditTypes = [
    {
      id: 'usdt',
      name: 'USDT',
      icon: DollarSign,
      color: 'from-green-500 to-green-600',
      buyRate: 10.8,
      sellRate: 10.2,
      min: 50,
      max: 10000,
      processing: 'instant'
    },
    {
      id: 'paypal',
      name: 'PayPal',
      icon: CreditCard,
      color: 'from-blue-600 to-blue-700',
      buyRate: 11.2,
      sellRate: 9.8,
      min: 25,
      max: 5000,
      processing: 'manual'
    },
    {
      id: 'google',
      name: 'Google Play',
      icon: Gift,
      color: 'from-red-500 to-red-600',
      buyRate: 11.5,
      sellRate: 9.5,
      min: 10,
      max: 2000,
      processing: 'instant'
    },
    {
      id: 'apple',
      name: 'Apple Store',
      icon: Gift,
      color: 'from-gray-700 to-gray-900',
      buyRate: 11.8,
      sellRate: 9.2,
      min: 10,
      max: 2000,
      processing: 'instant'
    }
  ]

  const [orderType, setOrderType] = useState('buy')
  const [amount, setAmount] = useState('')

  const currentCredit = creditTypes.find(c => c.id === selectedType)
  const totalPrice = amount ? (parseFloat(amount) * (orderType === 'buy' ? currentCredit.buyRate : currentCredit.sellRate)).toFixed(2) : 0

  const handleOrder = () => {
    if (!amount || !currentCredit) return
    
    const message = `سلام، بغيت ${orderType === 'buy' ? 'نشري' : 'نبيع'} ${amount}$ ${currentCredit.name} - المجموع: ${formatPrice(parseFloat(totalPrice))}`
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

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          {Object.entries(t.features).map(([key, value], index) => {
            const icons = [DollarSign, Shield, Zap, Clock]
            const colors = ['text-green-600', 'text-blue-600', 'text-purple-600', 'text-yellow-600']
            const Icon = icons[index]
            
            return (
              <div key={key} className="bg-white p-6 rounded-2xl shadow-sm text-center">
                <Icon className={`w-8 h-8 ${colors[index]} mx-auto mb-3`} />
                <div className="font-semibold text-gray-900">{value}</div>
              </div>
            )
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Credit Types */}
          <div className="lg:col-span-1">
            <h3 className="text-xl font-bold text-gray-900 mb-6">
              {language === 'ar' ? 'اختر نوع الرصيد' : 'Select Credit Type'}
            </h3>
            <div className="space-y-4">
              {creditTypes.map((credit) => (
                <button
                  key={credit.id}
                  onClick={() => setSelectedType(credit.id)}
                  className={`w-full p-4 rounded-xl border-2 text-left rtl:text-right transition-all duration-300 ${
                    selectedType === credit.id
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300 bg-white'
                  }`}
                >
                  <div className="flex items-center space-x-3 rtl:space-x-reverse">
                    <div className={`w-12 h-12 bg-gradient-to-r ${credit.color} rounded-lg flex items-center justify-center`}>
                      <credit.icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold text-gray-900">{credit.name}</div>
                      <div className="text-sm text-gray-600">
                        {t.buy}: {credit.buyRate} MAD | {t.sell}: {credit.sellRate} MAD
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Order Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                {language === 'ar' ? 'إتمام الطلب' : 'Complete Order'}
              </h3>

              {/* Order Type Toggle */}
              <div className="flex bg-gray-100 rounded-xl p-1 mb-6">
                <button
                  onClick={() => setOrderType('buy')}
                  className={`flex-1 py-3 rounded-lg font-semibold transition-all duration-300 ${
                    orderType === 'buy'
                      ? 'bg-white text-blue-600 shadow-sm'
                      : 'text-gray-600'
                  }`}
                >
                  {t.buy}
                </button>
                <button
                  onClick={() => setOrderType('sell')}
                  className={`flex-1 py-3 rounded-lg font-semibold transition-all duration-300 ${
                    orderType === 'sell'
                      ? 'bg-white text-blue-600 shadow-sm'
                      : 'text-gray-600'
                  }`}
                >
                  {t.sell}
                </button>
              </div>

              {currentCredit && (
                <>
                  {/* Credit Info */}
                  <div className="bg-gray-50 rounded-xl p-6 mb-6">
                    <div className="flex items-center space-x-3 rtl:space-x-reverse mb-4">
                      <div className={`w-16 h-16 bg-gradient-to-r ${currentCredit.color} rounded-xl flex items-center justify-center`}>
                        <currentCredit.icon className="w-8 h-8 text-white" />
                      </div>
                      <div>
                        <h4 className="text-xl font-bold text-gray-900">{currentCredit.name}</h4>
                        <div className="text-blue-600 font-medium">
                          {orderType === 'buy' ? `${currentCredit.buyRate} MAD per $1` : `${currentCredit.sellRate} MAD per $1`}
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div>
                        <div className="text-sm text-gray-600">{t.minOrder}</div>
                        <div className="font-semibold">${currentCredit.min}</div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-600">{t.maxOrder}</div>
                        <div className="font-semibold">${currentCredit.max}</div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-600">{t.processing}</div>
                        <div className="font-semibold">
                          {currentCredit.processing === 'instant' ? t.instant : t.manual}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Amount Input */}
                  <div className="mb-6">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {t.amount} (USD)
                    </label>
                    <input
                      type="number"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      min={currentCredit.min}
                      max={currentCredit.max}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder={`${currentCredit.min} - ${currentCredit.max}`}
                    />
                  </div>

                  {/* Total */}
                  {amount && (
                    <div className="bg-blue-50 rounded-xl p-6 mb-6">
                      <div className="flex justify-between items-center">
                        <span className="text-lg font-medium text-gray-700">
                          {language === 'ar' ? 'المجموع:' : 'Total:'}
                        </span>
                        <span className="text-2xl font-bold text-blue-600">
                          {formatPrice(parseFloat(totalPrice))}
                        </span>
                      </div>
                    </div>
                  )}

                  {/* Order Button */}
                  <button
                    onClick={handleOrder}
                    disabled={!amount || parseFloat(amount) < currentCredit.min || parseFloat(amount) > currentCredit.max}
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 rounded-xl font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center space-x-2 rtl:space-x-reverse"
                  >
                    <span>{t.orderNow}</span>
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CreditsPage
