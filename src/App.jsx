import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { LanguageProvider } from './contexts/LanguageContext'
import { AuthProvider } from './contexts/AuthContext'
import Header from './components/Layout/Header'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import GamingAccountsPage from './pages/GamingAccountsPage'
import SMMServicesPage from './pages/SMMServicesPage'
import CreditsPage from './pages/CreditsPage'
import TopUpPage from './pages/TopUpPage'
import PremiumToolsPage from './pages/PremiumToolsPage'
import UserDashboard from './pages/UserDashboard'
import AdminDashboard from './pages/AdminDashboard'
import NotFoundPage from './pages/NotFoundPage'

function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <Router>
          <div className="min-h-screen bg-white flex flex-col">
            <Header />
            <main className="flex-grow">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/gaming" element={<GamingAccountsPage />} />
                <Route path="/smm" element={<SMMServicesPage />} />
                <Route path="/credits" element={<CreditsPage />} />
                <Route path="/topup" element={<TopUpPage />} />
                <Route path="/tools" element={<PremiumToolsPage />} />
                <Route path="/dashboard" element={<UserDashboard />} />
                <Route path="/admin" element={<AdminDashboard />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </Router>
      </AuthProvider>
    </LanguageProvider>
  )
}

export default App
