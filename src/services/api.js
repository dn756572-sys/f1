// src/services/api.js
import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000'

console.log('🔧 API Base URL configured:', API_BASE_URL)

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 15000, // 🔥 TĂNG LÊN 15s để backend có thời gian khởi động
  withCredentials: false
})

// Request interceptor
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    
    console.log(`🚀 API Request: ${config.method?.toUpperCase()} ${config.baseURL}${config.url}`)
    
    return config
  },
  (error) => {
    console.error('❌ API Request Error:', error)
    return Promise.reject(error)
  }
)

// Response interceptor - SỬA: Better timeout handling
api.interceptors.response.use(
  (response) => {
    console.log(`✅ API Response: ${response.status} ${response.config.url}`)
    return response
  },
  (error) => {
    console.error('❌ API Error:', {
      url: error.config?.url,
      status: error.response?.status,
      statusText: error.response?.statusText,
      data: error.response?.data,
      message: error.message,
      code: error.code
    })
    
    // 🔥 Xử lý timeout tốt hơn
    if (error.code === 'ECONNABORTED' || error.message.includes('timeout')) {
      const backendGuide = `
🚨 BACKEND SERVICES CHƯA CHẠY!

Vui lòng khởi động backend services trước:
1. Mở terminal mới
2. Chạy: cd food-ordering-soa-backend
3. Chạy: npm run dev:services
4. Đợi đến khi thấy "✅ All services started successfully"

Hoặc chạy từng service:
- npm run dev:gateway
- npm run dev:user
- npm run dev:catalog
- npm run dev:order
- npm run dev:payment
- npm run dev:notification
`
      console.error(backendGuide)
      return Promise.reject(new Error('Backend services chưa chạy. Vui lòng khởi động backend trước.'))
    }
    
    if (error.code === 'ERR_NETWORK' || error.message.includes('CONNECTION_REFUSED')) {
      const networkGuide = `
🌐 KHÔNG THỂ KẾT NỐI ĐẾN BACKEND!

Nguyên nhân có thể:
1. API Gateway chưa chạy trên port 4000
2. Backend services chưa được khởi động
3. Cổng 4000 bị block bởi firewall

Giải pháp:
1. Kiểm tra backend đang chạy: http://localhost:4000/health
2. Khởi động gateway: npm run dev:gateway
3. Kiểm tra kết nối network
`
      console.error(networkGuide)
      return Promise.reject(new Error('Không thể kết nối đến server. Vui lòng kiểm tra backend services.'))
    }
    
    // Ưu tiên hiển thị lỗi từ backend
    const backendError = error.response?.data?.error
    if (backendError?.message) {
      return Promise.reject(new Error(backendError.message))
    }
    
    if (error.response?.data?.message) {
      return Promise.reject(new Error(error.response.data.message))
    }
    
    if (error.response?.status === 401) {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      if (!window.location.pathname.includes('/auth')) {
        setTimeout(() => {
          window.location.href = '/auth/login'
        }, 1000)
      }
      return Promise.reject(new Error('Phiên đăng nhập đã hết hạn'))
    }
    
    // Default error message
    const message = error.response?.data?.error?.message || 
                   error.response?.data?.message || 
                   error.message || 
                   'Có lỗi xảy ra khi kết nối đến server'
    
    return Promise.reject(new Error(message))
  }
)

export const apiClient = {
  get: (url, config = {}) => api.get(url, config),
  post: (url, data = {}, config = {}) => api.post(url, data, config),
  put: (url, data = {}, config = {}) => api.put(url, data, config),
  patch: (url, data = {}, config = {}) => api.patch(url, data, config),
  delete: (url, config = {}) => api.delete(url, config),
}

export default api