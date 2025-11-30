// API Endpoints
export const API_ENDPOINTS = {
  // Auth endpoints
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    PROFILE: '/auth/profile',
    LOGOUT: '/auth/logout',
    REFRESH_TOKEN: '/auth/refresh-token',
    FORGOT_PASSWORD: '/auth/forgot-password',
    RESET_PASSWORD: '/auth/reset-password'
  },
  
  // Admin endpoints
  ADMIN: {
    DASHBOARD: {
      STATS: '/admin/dashboard/stats',
      RECENT_ORDERS: '/admin/orders/recent'
    },
    USERS: {
      LIST: '/admin/users',
      CREATE: '/admin/users',
      UPDATE: (id) => `/admin/users/${id}`,
      DELETE: (id) => `/admin/users/${id}`
    },
    PRODUCTS: {
      LIST: '/admin/products',
      CREATE: '/admin/products',
      UPDATE: (id) => `/admin/products/${id}`,
      DELETE: (id) => `/admin/products/${id}`
    },
    ORDERS: {
      LIST: '/admin/orders',
      DETAILS: (id) => `/admin/orders/${id}`,
      UPDATE_STATUS: (id) => `/admin/orders/${id}/status`
    },
    CATEGORIES: {
      LIST: '/admin/categories',
      CREATE: '/admin/categories',
      UPDATE: (id) => `/admin/categories/${id}`,
      DELETE: (id) => `/admin/categories/${id}`
    }
  },
  
  // Public endpoints
  CATALOG: {
    PRODUCTS: '/catalog/products',
    CATEGORIES: '/catalog/categories',
    SEARCH: '/catalog/search'
  },
  
  ORDERS: {
    CREATE: '/orders',
    LIST: '/orders',
    DETAILS: (id) => `/orders/${id}`,
    TRACK: (id) => `/orders/${id}/track`
  }
}

// Application Constants
export const ORDER_STATUS = {
  PENDING: 'Pending',
  CONFIRMED: 'Confirmed',
  PREPARING: 'Preparing',
  READY: 'Ready',
  OUT_FOR_DELIVERY: 'OutForDelivery',
  DELIVERED: 'Delivered',
  CANCELLED: 'Cancelled'
}

export const ORDER_STATUS_LABELS = {
  [ORDER_STATUS.PENDING]: 'Chờ xác nhận',
  [ORDER_STATUS.CONFIRMED]: 'Đã xác nhận',
  [ORDER_STATUS.PREPARING]: 'Đang chuẩn bị',
  [ORDER_STATUS.READY]: 'Sẵn sàng',
  [ORDER_STATUS.OUT_FOR_DELIVERY]: 'Đang giao hàng',
  [ORDER_STATUS.DELIVERED]: 'Đã giao',
  [ORDER_STATUS.CANCELLED]: 'Đã hủy'
}

export const PAYMENT_METHODS = {
  CREDIT_CARD: 'CreditCard',
  DEBIT_CARD: 'DebitCard',
  MOMO: 'MoMo',
  PAYPAL: 'PayPal',
  CASH: 'Cash'
}

export const PAYMENT_METHOD_LABELS = {
  [PAYMENT_METHODS.CREDIT_CARD]: 'Thẻ tín dụng',
  [PAYMENT_METHODS.DEBIT_CARD]: 'Thẻ ghi nợ',
  [PAYMENT_METHODS.MOMO]: 'Ví MoMo',
  [PAYMENT_METHODS.PAYPAL]: 'PayPal',
  [PAYMENT_METHODS.CASH]: 'Tiền mặt'
}

export const USER_ROLES = {
  ADMIN: 'Admin',
  MANAGER: 'Manager',
  CUSTOMER: 'Customer'
}

export const USER_ROLE_LABELS = {
  [USER_ROLES.ADMIN]: 'Quản trị viên',
  [USER_ROLES.MANAGER]: 'Quản lý',
  [USER_ROLES.CUSTOMER]: 'Khách hàng'
}

export const CATEGORIES = {
  PIZZA: 'Pizza',
  BURGER: 'Burgers',
  VIETNAMESE: 'Món Việt',
  DRINKS: 'Đồ uống',
  DESSERTS: 'Tráng miệng'
}

// Pagination
export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 10,
  PAGE_SIZES: [10, 25, 50, 100]
}

// Local Storage Keys
export const STORAGE_KEYS = {
  TOKEN: 'token',
  USER: 'user',
  CART: 'cart',
  THEME: 'theme'
}

// Date Formats
export const DATE_FORMATS = {
  DISPLAY: 'DD/MM/YYYY HH:mm',
  DATE_ONLY: 'DD/MM/YYYY',
  TIME_ONLY: 'HH:mm'
}