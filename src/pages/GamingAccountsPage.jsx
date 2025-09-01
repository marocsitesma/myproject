import React, { useState } from 'react'
import { Search, Filter, Star, Trophy, Zap, Shield } from 'lucide-react'
import { useLanguage } from '../contexts/LanguageContext'
import { gamingAccounts } from '../lib/data'
import { formatPrice } from '../lib/utils'

const GamingAccountsPage = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedGame, setSelectedGame] = useState('all')
  const { language } = useLanguage()

  const texts = {
    ar: {
      title: 'متجر حسابات الألعاب',
      subtitle: 'حسابات ألعاب برتب عالية وسكنز نادرة',
      search: 'ابحث عن لعبة...',
      allGames: 'جميع الألعاب',
      level: 'المستوى:',
      rank: 'الرتبة:',
      weapons: 'الأسلحة:',
      skins: 'السكنز:',
      buyNow: 'اشتري الآن',
      verified: 'محقق',
      highRank: 'رتبة عالية',
      rareSkins: 'سكنز نادرة',
      premium: 'مميز'
    },
    en: {
      title: 'Gaming Accounts Store',
      subtitle: 'Gaming accounts with high ranks and rare skins',
      search: 'Search for game...',
      allGames: 'All Games',
      level: 'Level:',
      rank: 'Rank:',
      weapons: 'Weapons:',
      skins: 'Skins:',
      buyNow: 'Buy Now',
      verified: 'Verified',
      highRank: 'High Rank',
      rareSkins: 'Rare Skins',
      premium: 'Premium'
    }
  }

  const t = texts[language]
  const games = ['all', 'Free Fire', 'PUBG Mobile', 'Valorant', 'COD Mobile']

  const filteredAccounts = gamingAccounts.filter(account => {
    const matchesSearch = account.game.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesGame = selectedGame === 'all' || account.game === selectedGame
    return matchesSearch && matchesGame
  })

  const handlePurchase = (account) => {
    const message = `سلام، بغيت نشري حساب ${account.game} مستوى ${account.level} رتبة ${account.rank} - السعر: ${formatPrice(account.price)}`
    const whatsappUrl = `https://wa.me/212753219510?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank')
  }

  const getGameColor = (game) => {
    const colors = {
      'Free Fire': 'from-orange-500 to-red-500',
      'PUBG Mobile': 'from-blue-500 to-indigo-600',
      'Valorant': 'from-red-500 to-pink-600',
      'COD Mobile': 'from-gray-700 to-gray-900'
    }
    return colors[game] || 'from-purple-500 to-blue-500'
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">{t.title}</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">{t.subtitle}</p>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col md:flex-row gap-4 mb-8 bg-white p-6 rounded-2xl shadow-sm">
          <div className="flex-1 relative">
            <Search className="absolute left-3 rtl:left-auto rtl:right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder={t.search}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 rtl:pl-4 rtl:pr-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          
          <div className="flex items-center space-x-2 rtl:space-x-reverse">
            <Filter className="w-5 h-5 text-gray-400" />
            <select
              value={selectedGame}
              onChange={(e) => setSelectedGame(e.target.value)}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">{t.allGames}</option>
              {games.slice(1).map(game => (
                <option key={game} value={game}>{game}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Gaming Accounts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {filteredAccounts.map((account) => (
            <div key={account.id} className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 group overflow-hidden">
              {/* Game Header */}
              <div className={`bg-gradient-to-r ${getGameColor(account.game)} p-6 text-white`}>
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-bold">{account.game}</h3>
                    <div className="flex items-center space-x-2 rtl:space-x-reverse mt-2">
                      <Trophy className="w-4 h-4" />
                      <span className="font-medium">{account.rank}</span>
                    </div>
                  </div>
                  <div className="text-right rtl:text-left">
                    <div className="text-2xl font-bold">{formatPrice(account.price)}</div>
                  </div>
                </div>
              </div>

              <div className="p-6">
                {/* Account Stats */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="text-center p-3 bg-gray-50 rounded-lg">
                    <div className="text-lg font-bold text-gray-900">{account.level}</div>
                    <div className="text-sm text-gray-600">{t.level}</div>
                  </div>
                  <div className="text-center p-3 bg-gray-50 rounded-lg">
                    <div className="text-lg font-bold text-gray-900">{account.skins}</div>
                    <div className="text-sm text-gray-600">{t.skins}</div>
                  </div>
                </div>

                {/* Features */}
                <div className="space-y-3 mb-6">
                  <div className="flex items-center space-x-2 rtl:space-x-reverse">
                    <Shield className="w-4 h-4 text-green-500" />
                    <span className="text-sm text-gray-600">{t.verified}</span>
                  </div>
                  <div className="flex items-center space-x-2 rtl:space-x-reverse">
                    <Star className="w-4 h-4 text-yellow-500" />
                    <span className="text-sm text-gray-600">{t.highRank}</span>
                  </div>
                  <div className="flex items-center space-x-2 rtl:space-x-reverse">
                    <Zap className="w-4 h-4 text-purple-500" />
                    <span className="text-sm text-gray-600">{t.rareSkins}</span>
                  </div>
                </div>

                {/* Weapons */}
                <div className="mb-6">
                  <h4 className="font-semibold text-gray-700 mb-2">{t.weapons}</h4>
                  <div className="flex flex-wrap gap-2">
                    {account.weapons.map((weapon, index) => (
                      <span key={index} className="bg-blue-100 text-blue-800 px-2 py-1 rounded-lg text-xs font-medium">
                        {weapon}
                      </span>
                    ))}
                  </div>
                </div>

                <button 
                  onClick={() => handlePurchase(account)}
                  className={`w-full bg-gradient-to-r ${getGameColor(account.game)} text-white py-3 rounded-xl font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300`}
                >
                  {t.buyNow}
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredAccounts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">
              {language === 'ar' ? 'لا توجد حسابات متطابقة مع البحث' : 'No accounts match your search'}
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default GamingAccountsPage
