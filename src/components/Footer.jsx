import React from 'react'
import { Star, Mail, Phone, MapPin, Facebook, Instagram, Twitter } from 'lucide-react'
import { useLanguage } from '../contexts/LanguageContext'

const Footer = () => {
  const { language } = useLanguage()

  const texts = {
    ar: {
      description: 'منصة مغربية رائدة لتقديم أفضل الخدمات الرقمية بجودة عالية وأسعار تنافسية',
      quickLinks: 'روابط سريعة',
      services: 'الخدمات',
      contact: 'تواصل معنا',
      rights: 'جميع الحقوق محفوظة',
      links: [
        { name: 'عن الموقع', href: '#about' },
        { name: 'الشروط والأحكام', href: '#terms' },
        { name: 'سياسة الخصوصية', href: '#privacy' },
        { name: 'اتصل بنا', href: '#contact' }
      ],
      servicesList: [
        { name: 'تطوير المواقع', href: '#websites' },
        { name: 'الحسابات المدفوعة', href: '#accounts' },
        { name: 'حسابات الألعاب', href: '#gaming' },
        { name: 'خدمات SMM', href: '#smm' }
      ]
    },
    en: {
      description: 'Leading Moroccan platform providing the best digital services with high quality and competitive prices',
      quickLinks: 'Quick Links',
      services: 'Services',
      contact: 'Contact Us',
      rights: 'All rights reserved',
      links: [
        { name: 'About Us', href: '#about' },
        { name: 'Terms & Conditions', href: '#terms' },
        { name: 'Privacy Policy', href: '#privacy' },
        { name: 'Contact Us', href: '#contact' }
      ],
      servicesList: [
        { name: 'Website Development', href: '#websites' },
        { name: 'Premium Accounts', href: '#accounts' },
        { name: 'Gaming Accounts', href: '#gaming' },
        { name: 'SMM Services', href: '#smm' }
      ]
    }
  }

  const t = texts[language]

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-2 rtl:space-x-reverse mb-4">
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-2 rounded-lg">
                <Star className="w-6 h-6" />
              </div>
              <span className="text-xl font-bold">MarocSites.ma</span>
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed">
              {t.description}
            </p>
            
            {/* Social Links */}
            <div className="flex space-x-4 rtl:space-x-reverse">
              <a href="#" className="bg-gray-800 hover:bg-blue-600 p-2 rounded-lg transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="bg-gray-800 hover:bg-pink-600 p-2 rounded-lg transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="bg-gray-800 hover:bg-blue-400 p-2 rounded-lg transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">{t.quickLinks}</h3>
            <ul className="space-y-2">
              {t.links.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="text-gray-400 hover:text-white transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4">{t.services}</h3>
            <ul className="space-y-2">
              {t.servicesList.map((service, index) => (
                <li key={index}>
                  <a href={service.href} className="text-gray-400 hover:text-white transition-colors">
                    {service.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">{t.contact}</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 rtl:space-x-reverse">
                <Phone className="w-5 h-5 text-gray-400" />
                <span className="text-gray-400">+212 753 219 510</span>
              </div>
              <div className="flex items-center space-x-3 rtl:space-x-reverse">
                <Mail className="w-5 h-5 text-gray-400" />
                <span className="text-gray-400">contact@marocsites.ma</span>
              </div>
              <div className="flex items-center space-x-3 rtl:space-x-reverse">
                <MapPin className="w-5 h-5 text-gray-400" />
                <span className="text-gray-400">
                  {language === 'ar' ? 'الدار البيضاء، المغرب' : 'Casablanca, Morocco'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Border */}
        <div className="border-t border-gray-800 mt-12 pt-8 text-center">
          <p className="text-gray-400">
            © 2025 MarocSites.ma - {t.rights}
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
