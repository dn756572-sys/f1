// src/services/auth.js
import api from './api'

// 🔥 THÊM: Mock mode khi backend không chạy
const MOCK_MODE = true // Có thể set thành false để dùng real API
const MOCK_DELAY = 1000

const mockUsers = {
  'admin@foodapp.com': { 
    password: 'admin123', 
    userId: '11111111-1111-1111-1111-111111111111', 
    roles: ['Admin'],
    userData: {
      UserId: '11111111-1111-1111-1111-111111111111',
      Email: 'admin@foodapp.com',
      FirstName: 'Admin',
      LastName: 'System',
      PhoneNumber: '0901234567',
      IsActive: true,
      IsEmailVerified: true
    }
  },
  'customer1@gmail.com': { 
    password: 'customer123', 
    userId: '22222222-2222-2222-2222-222222222222', 
    roles: ['Customer'],
    userData: {
      UserId: '22222222-2222-2222-2222-222222222222',
      Email: 'customer1@gmail.com',
      FirstName: 'John',
      LastName: 'Doe',
      PhoneNumber: '0912345678',
      IsActive: true,
      IsEmailVerified: true
    }
  }
}

const mockAuth = {
  login: (email, password) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const user = mockUsers[email]
        
        if (!user) {
          reject(new Error('Invalid email or password'))
          return
        }

        if (password !== user.password) {
          reject(new Error('Invalid email or password'))
          return
        }

        const mockToken = `mock-jwt-token-${Date.now()}`
        
        const response = {
          success: true,
          data: {
            user: {
              userId: user.userId,
              email: user.userData.Email,
              firstName: user.userData.FirstName,
              lastName: user.userData.LastName,
              phoneNumber: user.userData.PhoneNumber,
              roles: user.roles,
              role: user.roles[0]
            },
            token: mockToken
          },
          message: 'Login successful (mock)'
        }
        
        console.log('✅ Mock Auth: Login successful', response.data.user)
        resolve(response)
      }, MOCK_DELAY)
    })
  },

  register: (userData) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const mockUser = {
          UserId: 'mock-user-' + Date.now(),
          Email: userData.email,
          FirstName: userData.firstName,
          LastName: userData.lastName,
          PhoneNumber: userData.phoneNumber,
          IsActive: true,
          IsEmailVerified: false,
          roles: ['Customer']
        }

        const mockToken = 'mock-jwt-token-' + Date.now()

        const response = {
          success: true,
          data: {
            user: {
              userId: mockUser.UserId,
              email: mockUser.Email,
              firstName: mockUser.FirstName,
              lastName: mockUser.LastName,
              phoneNumber: mockUser.PhoneNumber,
              roles: mockUser.roles,
              role: 'Customer'
            },
            token: mockToken
          },
          message: 'User registered successfully (mock)'
        }
        
        resolve(response)
      }, MOCK_DELAY)
    })
  }
}

export const authService = {
  async login(email, password) {
    try {
      console.log('🔐 Auth Service: Attempting login with:', { email })
      
      // 🔥 THÊM: Sử dụng mock nếu backend không chạy
      if (MOCK_MODE) {
        console.log('🔄 Auth Service: Using mock authentication')
        return await mockAuth.login(email, password)
      }
      
      const response = await api.post('/api/auth/login', { 
        email: email, 
        password: password 
      })
      
      console.log('✅ Auth Service: Login response received:', response)
      
      const responseData = response.data || response
      
      if (responseData?.data?.token) {
        localStorage.setItem('token', responseData.data.token)
        localStorage.setItem('user', JSON.stringify(responseData.data.user))
        console.log('✅ Auth Service: Token saved to localStorage')
      } else if (responseData?.token) {
        localStorage.setItem('token', responseData.token)
        localStorage.setItem('user', JSON.stringify(responseData.user || responseData))
        console.log('✅ Auth Service: Token saved to localStorage (fallback)')
      }
      
      return responseData
    } catch (error) {
      console.error('❌ Auth Service: Login error:', error.message)
      
      // 🔥 THÊM: Fallback to mock nếu real API fail
      if (error.message.includes('Backend services') || error.message.includes('timeout')) {
        console.log('🔄 Auth Service: Falling back to mock authentication')
        return await mockAuth.login(email, password)
      }
      
      throw error
    }
  },

  async register(userData) {
    try {
      console.log('👤 Auth Service: Attempting register with:', { email: userData.email })
      
      // 🔥 THÊM: Sử dụng mock nếu backend không chạy
      if (MOCK_MODE) {
        console.log('🔄 Auth Service: Using mock registration')
        return await mockAuth.register(userData)
      }
      
      const response = await api.post('/api/auth/register', userData)
      
      const responseData = response.data || response
      
      if (responseData?.data?.token) {
        localStorage.setItem('token', responseData.data.token)
        localStorage.setItem('user', JSON.stringify(responseData.data.user))
      } else if (responseData?.token) {
        localStorage.setItem('token', responseData.token)
        localStorage.setItem('user', JSON.stringify(responseData.user || responseData))
      }
      
      return responseData
    } catch (error) {
      console.error('❌ Auth Service: Register error:', error)
      
      // 🔥 THÊM: Fallback to mock nếu real API fail
      if (error.message.includes('Backend services') || error.message.includes('timeout')) {
        console.log('🔄 Auth Service: Falling back to mock registration')
        return await mockAuth.register(userData)
      }
      
      throw error
    }
  },

  async logout() {
    try {
      console.log('🚪 Auth Service: Attempting logout')
      
      if (!MOCK_MODE) {
        await api.post('/api/auth/logout')
      }
    } catch (error) {
      console.error('❌ Auth Service: Logout error:', error)
    } finally {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      localStorage.removeItem('cart')
      console.log('✅ Auth Service: Local storage cleared')
    }
  },

  async getProfile() {
    try {
      console.log('👤 Auth Service: Getting user profile')
      
      if (MOCK_MODE) {
        const user = this.getCurrentUser()
        return {
          success: true,
          data: { user }
        }
      }
      
      const response = await api.get('/api/users/profile')
      return response.data || response
    } catch (error) {
      console.error('❌ Auth Service: Get profile error:', error)
      throw error
    }
  },

  async updateProfile(profileData) {
    try {
      console.log('✏️ Auth Service: Updating profile')
      
      if (MOCK_MODE) {
        const currentUser = this.getCurrentUser()
        const updatedUser = { ...currentUser, ...profileData }
        localStorage.setItem('user', JSON.stringify(updatedUser))
        return {
          success: true,
          data: { user: updatedUser }
        }
      }
      
      const response = await api.put('/api/users/profile', profileData)
      const responseData = response.data || response
      
      // Update local storage
      const currentUser = JSON.parse(localStorage.getItem('user') || '{}')
      const updatedUser = { ...currentUser, ...(responseData.user || responseData) }
      localStorage.setItem('user', JSON.stringify(updatedUser))
      
      return responseData
    } catch (error) {
      console.error('❌ Auth Service: Update profile error:', error)
      throw error
    }
  },

  async refreshToken() {
    try {
      console.log('🔄 Auth Service: Refreshing token')
      
      if (MOCK_MODE) {
        const mockToken = 'mock-refreshed-token-' + Date.now()
        localStorage.setItem('token', mockToken)
        return { success: true, token: mockToken }
      }
      
      const response = await api.post('/api/auth/refresh-token')
      const responseData = response.data || response
      
      if (responseData?.token) {
        localStorage.setItem('token', responseData.token)
      }
      
      return responseData
    } catch (error) {
      console.error('❌ Auth Service: Refresh token error:', error)
      throw error
    }
  },

  async forgotPassword(email) {
    try {
      console.log('📧 Auth Service: Forgot password for:', email)
      
      if (MOCK_MODE) {
        return { success: true, message: 'Reset password email sent (mock)' }
      }
      
      const response = await api.post('/api/auth/forgot-password', { email })
      return response.data || response
    } catch (error) {
      console.error('❌ Auth Service: Forgot password error:', error)
      throw error
    }
  },

  async resetPassword(token, newPassword) {
    try {
      console.log('🔑 Auth Service: Resetting password')
      
      if (MOCK_MODE) {
        return { success: true, message: 'Password reset successful (mock)' }
      }
      
      const response = await api.post('/api/auth/reset-password', { 
        token, 
        password: newPassword 
      })
      return response.data || response
    } catch (error) {
      console.error('❌ Auth Service: Reset password error:', error)
      throw error
    }
  },

  // SỬA: Cải thiện token validation
  isAuthenticated() {
    const token = localStorage.getItem('token')
    if (!token) {
      console.log('🔐 Auth Service: No token found')
      return false
    }
    
    try {
      // Kiểm tra token structure - bỏ qua cho mock token
      if (token.startsWith('mock-')) {
        console.log('🔐 Auth Service: Mock token detected - considering as valid')
        return true
      }
      
      const parts = token.split('.')
      if (parts.length !== 3) {
        console.log('🔐 Auth Service: Invalid token structure')
        return false
      }
      
      const payload = JSON.parse(atob(parts[1]))
      const isValid = payload.exp > Date.now() / 1000
      console.log('🔐 Auth Service: Token validation result:', isValid)
      return isValid
    } catch (error) {
      console.error('🔐 Auth Service: Token validation error:', error)
      return false
    }
  },

  getCurrentUser() {
    try {
      const userStr = localStorage.getItem('user')
      const user = userStr ? JSON.parse(userStr) : null
      console.log('👤 Auth Service: Current user:', user?.email)
      return user
    } catch (error) {
      console.error('❌ Auth Service: Error getting current user:', error)
      return null
    }
  },

  // 🔥 SỬA QUAN TRỌNG: Cải thiện logic kiểm tra admin
  isAdmin() {
    const user = this.getCurrentUser()
    
    if (!user) {
      console.log('👑 Auth Service: No user found')
      return false
    }
    
    // Kiểm tra nhiều trường hợp role
    const isAdmin = 
      user?.role === 'Admin' || 
      user?.role === 'Manager' || 
      user?.roles?.includes('Admin') || 
      user?.roles?.includes('Manager') ||
      (user?.roles && Array.isArray(user.roles) && user.roles.some(role => 
        ['Admin', 'Manager'].includes(role)
      ))
    
    console.log('👑 Auth Service: Is admin check:', { 
      email: user?.email, 
      role: user?.role, 
      roles: user?.roles,
      isAdmin 
    })
    
    return isAdmin
  },

  getAuthHeaders() {
    const token = localStorage.getItem('token')
    const headers = token ? { Authorization: `Bearer ${token}` } : {}
    console.log('📋 Auth Service: Auth headers:', headers)
    return headers
  },

  // 🔥 THÊM: Method để kiểm tra backend status
  async checkBackendStatus() {
    try {
      const response = await api.get('/health', { timeout: 5000 })
      return { 
        status: 'connected', 
        data: response.data || response 
      }
    } catch (error) {
      return { 
        status: 'disconnected', 
        error: error.message 
      }
    }
  }
}