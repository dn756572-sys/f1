import { ORDER_STATUS_LABELS, PAYMENT_METHOD_LABELS, USER_ROLE_LABELS } from './constants'

export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND'
  }).format(amount)
}

export const formatDate = (dateString, options = {}) => {
  const defaultOptions = {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  }
  
  return new Date(dateString).toLocaleDateString('vi-VN', { ...defaultOptions, ...options })
}

export const formatDateShort = (dateString) => {
  return new Date(dateString).toLocaleDateString('vi-VN')
}

export const formatTime = (dateString) => {
  return new Date(dateString).toLocaleTimeString('vi-VN', {
    hour: '2-digit',
    minute: '2-digit'
  })
}

export const getOrderStatusLabel = (status) => {
  return ORDER_STATUS_LABELS[status] || status
}

export const getPaymentMethodLabel = (method) => {
  return PAYMENT_METHOD_LABELS[method] || method
}

export const getUserRoleLabel = (role) => {
  return USER_ROLE_LABELS[role] || role
}

export const getStatusColor = (status) => {
  const colors = {
    'Pending': 'bg-yellow-100 text-yellow-800 border-yellow-200',
    'Confirmed': 'bg-blue-100 text-blue-800 border-blue-200',
    'Preparing': 'bg-orange-100 text-orange-800 border-orange-200',
    'Ready': 'bg-green-100 text-green-800 border-green-200',
    'OutForDelivery': 'bg-purple-100 text-purple-800 border-purple-200',
    'Delivered': 'bg-green-100 text-green-800 border-green-200',
    'Cancelled': 'bg-red-100 text-red-800 border-red-200'
  }
  return colors[status] || 'bg-gray-100 text-gray-800 border-gray-200'
}

export const getRoleColor = (role) => {
  const colors = {
    'Admin': 'bg-red-100 text-red-800 border-red-200',
    'Manager': 'bg-blue-100 text-blue-800 border-blue-200',
    'Customer': 'bg-green-100 text-green-800 border-green-200'
  }
  return colors[role] || 'bg-gray-100 text-gray-800 border-gray-200'
}

export const debounce = (func, wait) => {
  let timeout
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout)
      func(...args)
    }
    clearTimeout(timeout)
    timeout = setTimeout(later, wait)
  }
}

export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return re.test(email)
}

export const validatePhone = (phone) => {
  const re = /^(0|\+84)(\d{9,10})$/
  return re.test(phone)
}

export const formatPhoneNumber = (phone) => {
  if (!phone) return ''
  
  // Remove all non-digit characters
  const cleaned = phone.replace(/\D/g, '')
  
  // Check if the number starts with 84
  if (cleaned.startsWith('84')) {
    return `+${cleaned}`
  }
  
  // Check if the number starts with 0
  if (cleaned.startsWith('0')) {
    return `+84${cleaned.slice(1)}`
  }
  
  return `+84${cleaned}`
}

export const generateOrderNumber = () => {
  const timestamp = Date.now().toString()
  const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0')
  return `ORD-${timestamp.slice(-6)}-${random}`
}

export const calculateOrderTotal = (items) => {
  const subtotal = items.reduce((sum, item) => sum + (item.unitPrice * item.quantity), 0)
  const tax = subtotal * 0.1 // 10% VAT
  const total = subtotal + tax
  
  return {
    subtotal,
    tax,
    total
  }
}

export const truncateText = (text, maxLength) => {
  if (text.length <= maxLength) return text
  return text.substring(0, maxLength) + '...'
}

export const capitalizeFirstLetter = (string) => {
  return string.charAt(0).toUpperCase() + string.slice(1).toLowerCase()
}

// File size validation
export const validateFileSize = (file, maxSizeMB = 5) => {
  const maxSize = maxSizeMB * 1024 * 1024
  return file.size <= maxSize
}

// Image URL validation
export const isValidImageUrl = (url) => {
  if (!url) return false
  try {
    new URL(url)
    return /\.(jpg|jpeg|png|webp|gif)$/i.test(url)
  } catch {
    return false
  }
}

// Local storage helpers
export const storage = {
  get: (key) => {
    try {
      const item = localStorage.getItem(key)
      return item ? JSON.parse(item) : null
    } catch (error) {
      console.error('Error reading from localStorage:', error)
      return null
    }
  },
  
  set: (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch (error) {
      console.error('Error writing to localStorage:', error)
    }
  },
  
  remove: (key) => {
    try {
      localStorage.removeItem(key)
    } catch (error) {
      console.error('Error removing from localStorage:', error)
    }
  },
  
  clear: () => {
    try {
      localStorage.clear()
    } catch (error) {
      console.error('Error clearing localStorage:', error)
    }
  }
}