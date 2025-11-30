import { useState, useEffect } from 'react'
import { orderService } from '../services/orders'
import toast from 'react-hot-toast'

export const useOrders = () => {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    loadOrders()
  }, [])

  const loadOrders = async () => {
    try {
      setLoading(true)
      setError(null)
      const ordersData = await orderService.getUserOrders()
      setOrders(ordersData)
    } catch (err) {
      setError('Failed to load orders')
      toast.error('Lỗi khi tải đơn hàng')
    } finally {
      setLoading(false)
    }
  }

  const createOrder = async (orderData) => {
    try {
      const newOrder = await orderService.createOrder(orderData)
      setOrders(prev => [newOrder, ...prev])
      return newOrder
    } catch (err) {
      toast.error('Lỗi khi tạo đơn hàng')
      throw err
    }
  }

  const cancelOrder = async (orderId) => {
    try {
      await orderService.cancelOrder(orderId)
      setOrders(prev => prev.map(order => 
        order.id === orderId ? { ...order, status: 'Cancelled' } : order
      ))
      toast.success('Hủy đơn hàng thành công')
    } catch (err) {
      toast.error('Lỗi khi hủy đơn hàng')
      throw err
    }
  }

  return {
    orders,
    loading,
    error,
    refetch: loadOrders,
    createOrder,
    cancelOrder
  }
}