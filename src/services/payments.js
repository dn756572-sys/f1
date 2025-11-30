import api from './api'

export const paymentService = {
  async processPayment(paymentData) {
    const response = await api.post('/payments/process', paymentData)
    return response.data
  },

  async getPaymentMethods() {
    const response = await api.get('/payments/methods')
    return response.data
  },

  async getPaymentHistory() {
    const response = await api.get('/payments/history')
    return response.data
  }
}