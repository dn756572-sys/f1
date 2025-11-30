import api from './api'

// Mock data for development
const mockOrders = [
  {
    id: '1',
    orderNumber: 'ORD-001',
    userId: '2',
    customerName: 'John Doe',
    customerEmail: 'customer@gmail.com',
    customerPhone: '0912345678',
    items: [
      {
        productId: '1',
        productName: 'Pizza Margherita',
        quantity: 1,
        unitPrice: 12.99,
        totalPrice: 12.99,
        imageUrl: '/images/products/margherita.jpg',
        specialInstructions: 'Thêm phô mai'
      },
      {
        productId: '6',
        productName: 'Coca Cola',
        quantity: 2,
        unitPrice: 1.99,
        totalPrice: 3.98,
        imageUrl: '/images/products/coca-cola.jpg'
      }
    ],
    subtotal: 16.97,
    tax: 1.70,
    totalAmount: 18.67,
    status: 'Delivered',
    paymentMethod: 'MoMo',
    paymentStatus: 'Completed',
    shippingAddress: {
      addressLine1: '123 Đường Lê Lợi',
      addressLine2: 'Quận 1',
      city: 'Hồ Chí Minh',
      state: 'HCMC',
      zipCode: '700000',
      country: 'Vietnam'
    },
    customerNotes: 'Giao hàng trước 18:00',
    estimatedDeliveryTime: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString(),
    actualDeliveryTime: new Date(Date.now() + 1.5 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    statusHistory: [
      { status: 'Pending', statusChangedAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString() },
      { status: 'Confirmed', statusChangedAt: new Date(Date.now() - 23 * 60 * 60 * 1000).toISOString() },
      { status: 'Preparing', statusChangedAt: new Date(Date.now() - 22 * 60 * 60 * 1000).toISOString() },
      { status: 'OutForDelivery', statusChangedAt: new Date(Date.now() - 21 * 60 * 60 * 1000).toISOString() },
      { status: 'Delivered', statusChangedAt: new Date(Date.now() - 20 * 60 * 60 * 1000).toISOString() }
    ]
  },
  {
    id: '2',
    orderNumber: 'ORD-002',
    userId: '2',
    customerName: 'John Doe',
    customerEmail: 'customer@gmail.com',
    customerPhone: '0912345678',
    items: [
      {
        productId: '3',
        productName: 'Burger Bò Phô Mai',
        quantity: 2,
        unitPrice: 8.99,
        totalPrice: 17.98,
        imageUrl: '/images/products/cheeseburger.jpg'
      }
    ],
    subtotal: 17.98,
    tax: 1.80,
    totalAmount: 19.78,
    status: 'Preparing',
    paymentMethod: 'CreditCard',
    paymentStatus: 'Completed',
    shippingAddress: {
      addressLine1: '123 Đường Lê Lợi',
      addressLine2: 'Quận 1',
      city: 'Hồ Chí Minh',
      state: 'HCMC',
      zipCode: '700000',
      country: 'Vietnam'
    },
    estimatedDeliveryTime: new Date(Date.now() + 45 * 60 * 1000).toISOString(),
    createdAt: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
    statusHistory: [
      { status: 'Pending', statusChangedAt: new Date(Date.now() - 30 * 60 * 1000).toISOString() },
      { status: 'Confirmed', statusChangedAt: new Date(Date.now() - 25 * 60 * 1000).toISOString() },
      { status: 'Preparing', statusChangedAt: new Date(Date.now() - 20 * 60 * 1000).toISOString() }
    ]
  }
]

export const orderService = {
  async createOrder(orderData) {
    // Simulate API call
    return new Promise((resolve) => {
      setTimeout(() => {
        const newOrder = {
          id: Date.now().toString(),
          orderNumber: `ORD-${Date.now().toString().slice(-6)}`,
          ...orderData,
          status: 'Pending',
          paymentStatus: 'Pending',
          createdAt: new Date().toISOString(),
          statusHistory: [
            { status: 'Pending', statusChangedAt: new Date().toISOString() }
          ]
        }
        resolve(newOrder)
      }, 1000)
    })
  },

  async getUserOrders() {
    // Simulate API call
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(mockOrders)
      }, 600)
    })
  },

  async getOrderById(id) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const order = mockOrders.find(o => o.id === id)
        if (order) {
          resolve(order)
        } else {
          reject(new Error('Order not found'))
        }
      }, 400)
    })
  },

  async cancelOrder(id) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ success: true })
      }, 500)
    })
  },

  async trackOrder(id) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const order = mockOrders.find(o => o.id === id)
        resolve(order || null)
      }, 300)
    })
  }
}