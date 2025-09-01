import { faker } from '@faker-js/faker'

// Mock Products Data
export const websiteServices = [
  {
    id: 1,
    title: 'موقع شخصي احترافي',
    titleEn: 'Professional Personal Website',
    price: 1500,
    features: ['تصميم مخصص', 'متجاوب', 'SEO محسن', 'استضافة سنة'],
    featuresEn: ['Custom Design', 'Responsive', 'SEO Optimized', '1 Year Hosting'],
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop'
  },
  {
    id: 2,
    title: 'متجر إلكتروني',
    titleEn: 'E-commerce Store',
    price: 3500,
    features: ['نظام دفع متكامل', 'إدارة المخزون', 'لوحة تحكم', 'SSL مجاني'],
    featuresEn: ['Payment Integration', 'Inventory Management', 'Admin Panel', 'Free SSL'],
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=300&fit=crop'
  },
  {
    id: 3,
    title: 'موقع شركة',
    titleEn: 'Corporate Website',
    price: 2500,
    features: ['متعدد الصفحات', 'نظام إدارة المحتوى', 'نماذج تواصل', 'تحليلات'],
    featuresEn: ['Multi-page', 'CMS', 'Contact Forms', 'Analytics'],
    image: 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=400&h=300&fit=crop'
  }
]

export const accountsStore = [
  {
    id: 1,
    platform: 'Netflix',
    type: 'Premium',
    duration: '1 شهر',
    price: 45,
    stock: 23,
    delivery: 'instant'
  },
  {
    id: 2,
    platform: 'Spotify',
    type: 'Premium',
    duration: '3 أشهر',
    price: 85,
    stock: 15,
    delivery: 'instant'
  },
  {
    id: 3,
    platform: 'Disney+',
    type: 'Premium',
    duration: '1 شهر',
    price: 40,
    stock: 8,
    delivery: 'manual'
  },
  {
    id: 4,
    platform: 'YouTube Premium',
    type: 'Premium',
    duration: '2 أشهر',
    price: 60,
    stock: 12,
    delivery: 'instant'
  },
  {
    id: 5,
    platform: 'Adobe Creative Cloud',
    type: 'All Apps',
    duration: '1 شهر',
    price: 120,
    stock: 5,
    delivery: 'manual'
  }
]

export const gamingAccounts = [
  {
    id: 1,
    game: 'Free Fire',
    level: 65,
    rank: 'Heroic',
    price: 250,
    weapons: ['AK74', 'AWM', 'M1014'],
    skins: 12
  },
  {
    id: 2,
    game: 'PUBG Mobile',
    level: 85,
    rank: 'Crown III',
    price: 400,
    weapons: ['M416', 'AWM', 'Groza'],
    skins: 18
  },
  {
    id: 3,
    game: 'Valorant',
    level: 45,
    rank: 'Diamond II',
    price: 600,
    weapons: ['Vandal', 'Phantom', 'Operator'],
    skins: 8
  },
  {
    id: 4,
    game: 'COD Mobile',
    level: 150,
    rank: 'Legendary',
    price: 350,
    weapons: ['AK-47', 'DL Q33', 'HVK-30'],
    skins: 25
  }
]

export const smmServices = [
  {
    id: 1,
    platform: 'Instagram',
    service: 'متابعين حقيقيين',
    packages: [
      { amount: 1000, price: 150 },
      { amount: 5000, price: 650 },
      { amount: 10000, price: 1200 }
    ]
  },
  {
    id: 2,
    platform: 'TikTok',
    service: 'مشاهدات فيديو',
    packages: [
      { amount: 10000, price: 80 },
      { amount: 50000, price: 350 },
      { amount: 100000, price: 600 }
    ]
  },
  {
    id: 3,
    platform: 'YouTube',
    service: 'مشتركين حقيقيين',
    packages: [
      { amount: 500, price: 200 },
      { amount: 2000, price: 750 },
      { amount: 5000, price: 1800 }
    ]
  }
]

export const premiumTools = [
  {
    id: 1,
    name: 'Canva Pro',
    price: 45,
    period: 'شهرياً',
    features: ['قوالب مميزة', 'خلفيات شفافة', 'تحميل جودة عالية']
  },
  {
    id: 2,
    name: 'ChatGPT Plus',
    price: 80,
    period: 'شهرياً',
    features: ['استجابة أسرع', 'أولوية الوصول', 'ميزات حصرية']
  },
  {
    id: 3,
    name: 'Adobe Creative Cloud',
    price: 120,
    period: 'شهرياً',
    features: ['جميع التطبيقات', 'تخزين سحابي', 'خطوط مجانية']
  }
]

// Generate mock orders
export const mockOrders = Array.from({ length: 50 }, (_, i) => ({
  id: `#${String(i + 1001).padStart(6, '0')}`,
  customer: faker.person.fullName(),
  email: faker.internet.email(),
  service: faker.helpers.arrayElement(['موقع شخصي', 'Netflix Premium', 'Free Fire Account', 'Instagram Followers', 'TikTok Coins', 'Canva Pro']),
  amount: faker.number.int({ min: 50, max: 1500 }),
  status: faker.helpers.arrayElement(['pending', 'processing', 'completed', 'cancelled']),
  date: faker.date.recent({ days: 90 }),
  paymentMethod: faker.helpers.arrayElement(['stripe', 'paypal', 'manual'])
}))

// Generate mock users
export const mockUsers = Array.from({ length: 25 }, (_, i) => ({
  id: faker.string.uuid(),
  name: faker.person.fullName(),
  email: faker.internet.email(),
  role: faker.helpers.arrayElement(['user', 'user', 'user', 'editor']),
  joinDate: faker.date.past({ years: 2 }),
  avatar: faker.image.avatar(),
  lastLogin: faker.date.recent({ days: 30 }),
  orders: faker.number.int({ min: 0, max: 20 })
}));

// Combine all products for admin view
export const allProducts = [
  ...websiteServices.map(p => ({ ...p, id: `web-${p.id}`, category: 'Website Service', stock: 'N/A' })),
  ...accountsStore.map(p => ({ ...p, id: `acc-${p.id}`, title: `${p.platform} ${p.type}`, category: 'Premium Account' })),
  ...gamingAccounts.map(p => ({ ...p, id: `game-${p.id}`, title: `${p.game} Account`, category: 'Gaming Account', stock: 1 })),
  ...smmServices.map(p => ({ ...p, id: `smm-${p.id}`, title: `${p.platform} - ${p.service}`, category: 'SMM Service', price: p.packages[1].price, stock: '∞' })),
  ...premiumTools.map(p => ({ ...p, id: `tool-${p.id}`, title: p.name, category: 'Premium Tool', price: p.price, stock: '∞' }))
];
