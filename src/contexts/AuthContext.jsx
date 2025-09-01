import React, { createContext, useContext, useState } from 'react'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(false)

  const login = async (email, password) => {
    setLoading(true)
    try {
      // Mock login - updated with specific user data
      setTimeout(() => {
        if (email === 'mohmamedcontact@gmail.com') {
          // Admin User Data
          setUser({
            id: 1,
            name: 'Admin MarocSites',
            email: 'mohmamedcontact@gmail.com',
            role: 'admin',
            points: 1000
          })
        } else {
          // Regular User Data
          setUser({
            id: 2,
            name: 'مستخدم تجريبي',
            email,
            role: 'user',
            points: 250
          })
        }
        setLoading(false)
      }, 1000)
    } catch (error) {
      setLoading(false)
      throw error
    }
  }

  const register = async (name, email, password) => {
    setLoading(true)
    try {
      // Mock register - replace with actual API call
      setTimeout(() => {
        setUser({
          id: Date.now(),
          name,
          email,
          role: 'user',
          points: 0
        })
        setLoading(false)
      }, 1000)
    } catch (error) {
      setLoading(false)
      throw error
    }
  }

  const logout = () => {
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ 
      user, 
      login, 
      register, 
      logout, 
      loading,
      isAuthenticated: !!user,
      isAdmin: user?.role === 'admin'
    }}>
      {children}
    </AuthContext.Provider>
  )
}
