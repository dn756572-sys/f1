// src/context/AuthContext.jsx
import React, { createContext, useContext, useState, useEffect } from 'react'
import { authService } from '../services/auth'

const AuthContext = createContext(undefined)

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [backendStatus, setBackendStatus] = useState('checking') // 🔥 THÊM: backend status

  // Kiểm tra backend status
  useEffect(() => {
    const checkBackend = async () => {
      try {
        console.log('🔍 Checking backend status...')
        const status = await authService.checkBackendStatus()
        setBackendStatus(status.status)
        console.log(`✅ Backend status: ${status.status}`)
      } catch (error) {
        setBackendStatus('disconnected')
        console.log('❌ Backend status: disconnected')
      }
    }

    checkBackend()
  }, [])

  // Initialize auth state từ localStorage
  useEffect(() => {
    const initAuth = () => {
      try {
        console.log('🔄 Auth Context: Initializing auth state...')
        
        const token = localStorage.getItem('token')
        const userData = localStorage.getItem('user')
        
        console.log('🔄 Auth Context: Token exists:', !!token)
        console.log('🔄 Auth Context: User data exists:', !!userData)
        
        if (token && userData) {
          try {
            const parsedUser = JSON.parse(userData)
            
            // Kiểm tra token expiration
            if (authService.isAuthenticated()) {
              setUser(parsedUser)
              console.log('✅ Auth Context: User authenticated:', { 
                email: parsedUser.email, 
                role: parsedUser.role,
                roles: parsedUser.roles 
              })
            } else {
              console.log('⚠️ Auth Context: Token expired, clearing auth data')
              clearAuthData()
            }
          } catch (parseError) {
            console.error('❌ Auth Context: Error parsing user data:', parseError)
            clearAuthData()
          }
        } else {
          console.log('🔐 Auth Context: No auth data found')
          clearAuthData()
        }
      } catch (error) {
        console.error('❌ Auth Context: Auth initialization error:', error)
        clearAuthData()
      } finally {
        setLoading(false)
        console.log('✅ Auth Context: Auth initialization completed')
      }
    }

    initAuth()
  }, [])

  const clearAuthData = () => {
    console.log('🧹 Auth Context: Clearing auth data')
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    setUser(null)
  }

  const login = async (email, password) => {
    try {
      setLoading(true)
      setError(null)
      
      console.log('🔐 Auth Context: Attempting login with:', { email })
      
      const result = await authService.login(email, password)
      
      console.log('✅ Auth Context: Login successful, result:', result)
      
      // Xử lý response structure đúng
      const userData = result.data?.user || result.user || result
      const token = result.data?.token || result.token
      
      if (token && userData) {
        localStorage.setItem('token', token)
        localStorage.setItem('user', JSON.stringify(userData))
        setUser(userData)
        console.log('✅ Auth Context: User data saved to state and localStorage:', {
          email: userData.email,
          role: userData.role,
          roles: userData.roles
        })
      } else {
        throw new Error('Invalid response from server: missing user data or token')
      }
      
      return result
    } catch (error) {
      console.error('❌ Auth Context: Login error:', error.message)
      
      // Phân loại lỗi để hiển thị thông báo phù hợp
      let errorMessage = error.message
      
      if (error.message.includes('Invalid email or password')) {
        errorMessage = 'Email hoặc mật khẩu không đúng'
      } else if (error.message.includes('Phiên đăng nhập')) {
        errorMessage = 'Phiên đăng nhập đã hết hạn'
      } else if (error.message.includes('Invalid response')) {
        errorMessage = 'Lỗi định dạng dữ liệu từ server'
      }
      
      setError(errorMessage)
      throw new Error(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  const register = async (userData) => {
    try {
      setLoading(true)
      setError(null)
      
      console.log('👤 Auth Context: Attempting register with:', { email: userData.email })
      
      const result = await authService.register(userData)
      
      console.log('✅ Auth Context: Register successful, result:', result)
      
      // Xử lý response structure đúng
      const newUser = result.data?.user || result.user || result
      const token = result.data?.token || result.token
      
      if (token && newUser) {
        localStorage.setItem('token', token)
        localStorage.setItem('user', JSON.stringify(newUser))
        setUser(newUser)
      } else {
        throw new Error('Invalid response from server: missing user data or token')
      }
      
      return result
    } catch (error) {
      console.error('❌ Auth Context: Register error:', error)
      
      let errorMessage = error.message
      if (error.message.includes('already exists') || error.message.includes('USER_EXISTS')) {
        errorMessage = 'Email đã được sử dụng'
      } else if (error.message.includes('VALIDATION_ERROR')) {
        errorMessage = 'Thông tin đăng ký không hợp lệ'
      }
      
      setError(errorMessage)
      throw new Error(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  const logout = async () => {
    try {
      setLoading(true)
      console.log('🚪 Auth Context: Attempting logout')
      await authService.logout()
    } catch (error) {
      console.error('❌ Auth Context: Logout error:', error)
    } finally {
      clearAuthData()
      setError(null)
      setLoading(false)
      console.log('✅ Auth Context: Logout completed')
    }
  }

  const updateProfile = async (profileData) => {
    try {
      setError(null)
      console.log('✏️ Auth Context: Updating profile')
      
      const result = await authService.updateProfile(profileData)
      const updatedUser = result.data?.user || result.user || result
      
      setUser(updatedUser)
      localStorage.setItem('user', JSON.stringify(updatedUser))
      
      console.log('✅ Auth Context: Profile updated successfully')
      return result
    } catch (error) {
      console.error('❌ Auth Context: Update profile error:', error)
      setError(error.message)
      throw error
    }
  }

  const clearError = () => {
    console.log('🧹 Auth Context: Clearing error')
    setError(null)
  }

  // 🔥 SỬA: Đồng bộ logic kiểm tra admin với authService
  const isAdmin = authService.isAdmin()

  const value = {
    user,
    login,
    register,
    logout,
    updateProfile,
    clearError,
    isAuthenticated: !!user && authService.isAuthenticated(),
    isAdmin: isAdmin,
    backendStatus, // 🔥 THÊM: backend status
    loading,
    error
  }

  console.log('🔄 Auth Context: Provider value updated', { 
    user: user?.email, 
    isAuthenticated: value.isAuthenticated,
    isAdmin: value.isAdmin,
    backendStatus: value.backendStatus,
    loading: value.loading 
  })

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export { AuthContext }