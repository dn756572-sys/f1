import api from './api'

export const adminService = {
  // Dashboard
  async getDashboardStats() {
    try {
      const response = await api.get('/admin/dashboard/stats')
      return response.data
    } catch (error) {
      console.error('Error fetching dashboard stats:', error)
      throw error
    }
  },

  async getRecentOrders() {
    try {
      const response = await api.get('/admin/orders/recent')
      return response.data
    } catch (error) {
      console.error('Error fetching recent orders:', error)
      throw error
    }
  },

  // Products Management
  async getProducts() {
    try {
      const response = await api.get('/admin/products')
      return response.data
    } catch (error) {
      console.error('Error fetching products:', error)
      throw error
    }
  },

  async createProduct(productData) {
    try {
      const response = await api.post('/admin/products', productData)
      return response.data
    } catch (error) {
      console.error('Error creating product:', error)
      throw error
    }
  },

  async updateProduct(id, productData) {
    try {
      const response = await api.put(`/admin/products/${id}`, productData)
      return response.data
    } catch (error) {
      console.error('Error updating product:', error)
      throw error
    }
  },

  async deleteProduct(id) {
    try {
      const response = await api.delete(`/admin/products/${id}`)
      return response.data
    } catch (error) {
      console.error('Error deleting product:', error)
      throw error
    }
  },

  // Orders Management
  async getOrders() {
    try {
      const response = await api.get('/admin/orders')
      return response.data
    } catch (error) {
      console.error('Error fetching orders:', error)
      throw error
    }
  },

  async updateOrderStatus(id, status) {
    try {
      const response = await api.patch(`/admin/orders/${id}/status`, { status })
      return response.data
    } catch (error) {
      console.error('Error updating order status:', error)
      throw error
    }
  },

  async getOrderDetails(id) {
    try {
      const response = await api.get(`/admin/orders/${id}`)
      return response.data
    } catch (error) {
      console.error('Error fetching order details:', error)
      throw error
    }
  },

  // Users Management
  async getUsers() {
    try {
      const response = await api.get('/admin/users')
      return response.data
    } catch (error) {
      console.error('Error fetching users:', error)
      throw error
    }
  },

  async createUser(userData) {
    try {
      const response = await api.post('/admin/users', userData)
      return response.data
    } catch (error) {
      console.error('Error creating user:', error)
      throw error
    }
  },

  async updateUser(id, userData) {
    try {
      const response = await api.put(`/admin/users/${id}`, userData)
      return response.data
    } catch (error) {
      console.error('Error updating user:', error)
      throw error
    }
  },

  async deleteUser(id) {
    try {
      const response = await api.delete(`/admin/users/${id}`)
      return response.data
    } catch (error) {
      console.error('Error deleting user:', error)
      throw error
    }
  },

  // Categories Management
  async getCategories() {
    try {
      const response = await api.get('/admin/categories')
      return response.data
    } catch (error) {
      console.error('Error fetching categories:', error)
      throw error
    }
  },

  async createCategory(categoryData) {
    try {
      const response = await api.post('/admin/categories', categoryData)
      return response.data
    } catch (error) {
      console.error('Error creating category:', error)
      throw error
    }
  },

  async updateCategory(id, categoryData) {
    try {
      const response = await api.put(`/admin/categories/${id}`, categoryData)
      return response.data
    } catch (error) {
      console.error('Error updating category:', error)
      throw error
    }
  },

  async deleteCategory(id) {
    try {
      const response = await api.delete(`/admin/categories/${id}`)
      return response.data
    } catch (error) {
      console.error('Error deleting category:', error)
      throw error
    }
  }
}