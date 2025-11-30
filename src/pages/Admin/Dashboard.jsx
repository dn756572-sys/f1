import React, { useState, useEffect } from 'react'
import { 
  Users, 
  Package, 
  ShoppingCart, 
  DollarSign, 
  TrendingUp, 
  Clock,
  AlertTriangle
} from 'lucide-react'
import { adminService } from '../../services/admin'
import Button from '../../components/UI/Button'

const Dashboard = () => {
  const [stats, setStats] = useState({})
  const [recentOrders, setRecentOrders] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadDashboardData()
  }, [])

  const loadDashboardData = async () => {
    try {
      const [statsData, ordersData] = await Promise.all([
        adminService.getDashboardStats(),
        adminService.getRecentOrders()
      ])
      setStats(statsData)
      setRecentOrders(ordersData)
    } catch (error) {
      console.error('Error loading dashboard data:', error)
    } finally {
      setLoading(false)
    }
  }

  const statCards = [
    {
      title: 'Tổng doanh thu',
      value: stats.totalRevenue || 0,
      icon: DollarSign,
      color: 'text-green-600 bg-green-100',
      format: 'currency'
    },
    {
      title: 'Tổng đơn hàng',
      value: stats.totalOrders || 0,
      icon: ShoppingCart,
      color: 'text-blue-600 bg-blue-100',
      format: 'number'
    },
    {
      title: 'Sản phẩm',
      value: stats.totalProducts || 0,
      icon: Package,
      color: 'text-purple-600 bg-purple-100',
      format: 'number'
    },
    {
      title: 'Khách hàng',
      value: stats.totalCustomers || 0,
      icon: Users,
      color: 'text-orange-600 bg-orange-100',
      format: 'number'
    }
  ]

  const formatValue = (value, format) => {
    if (format === 'currency') {
      return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(value)
    }
    return value.toLocaleString('vi-VN')
  }

  if (loading) {
    return (
      <div className="container py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="card animate-pulse">
              <div className="h-6 bg-gray-300 rounded w-1/2 mb-2"></div>
              <div className="h-8 bg-gray-300 rounded w-3/4"></div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="container py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-gray-600">Tổng quan về hoạt động cửa hàng</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline">
            <Clock size={16} className="mr-2" />
            Hôm nay
          </Button>
          <Button>
            <TrendingUp size={16} className="mr-2" />
            Báo cáo
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statCards.map((stat, index) => {
          const IconComponent = stat.icon
          return (
            <div key={index} className="card hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-2">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {formatValue(stat.value, stat.format)}
                  </p>
                  <p className="text-sm text-green-600 mt-1 flex items-center">
                    <TrendingUp size={14} className="mr-1" />
                    +12.5%
                  </p>
                </div>
                <div className={`p-3 rounded-full ${stat.color}`}>
                  <IconComponent size={24} />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Recent Orders */}
        <div className="lg:col-span-2">
          <div className="card">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold">Đơn hàng gần đây</h2>
              <Button variant="outline" size="small">
                Xem tất cả
              </Button>
            </div>

            <div className="space-y-4">
              {recentOrders.map(order => (
                <div key={order.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-primary bg-opacity-10 rounded-lg flex items-center justify-center">
                      <Package className="text-primary" size={20} />
                    </div>
                    <div>
                      <p className="font-semibold">#{order.orderNumber}</p>
                      <p className="text-sm text-gray-600">{order.customerName}</p>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <p className="font-semibold">
                      {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(order.totalAmount)}
                    </p>
                    <p className={`text-sm px-2 py-1 rounded-full inline-block ${
                      order.status === 'Delivered' ? 'bg-green-100 text-green-800' :
                      order.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-blue-100 text-blue-800'
                    }`}>
                      {order.status}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Actions & Alerts */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <div className="card">
            <h3 className="font-bold mb-4">Thao tác nhanh</h3>
            <div className="space-y-3">
              <Button className="w-full justify-start">
                <Package size={16} className="mr-2" />
                Thêm sản phẩm
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Users size={16} className="mr-2" />
                Quản lý người dùng
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <ShoppingCart size={16} className="mr-2" />
                Xem đơn hàng
              </Button>
            </div>
          </div>

          {/* System Alerts */}
          <div className="card">
            <h3 className="font-bold mb-4 flex items-center gap-2">
              <AlertTriangle className="text-yellow-500" size={20} />
              Thông báo hệ thống
            </h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                <AlertTriangle className="text-yellow-600 mt-0.5 flex-shrink-0" size={16} />
                <div>
                  <p className="text-sm font-medium text-yellow-800">5 sản phẩm sắp hết hàng</p>
                  <p className="text-xs text-yellow-700">Cần nhập thêm hàng tồn kho</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                <Clock className="text-blue-600 mt-0.5 flex-shrink-0" size={16} />
                <div>
                  <p className="text-sm font-medium text-blue-800">3 đơn hàng đang chờ xử lý</p>
                  <p className="text-xs text-blue-700">Cần xác nhận đơn hàng</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard