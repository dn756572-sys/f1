import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Search, Filter, Calendar, Package, CheckCircle, Clock, Truck, XCircle } from 'lucide-react'
import { orderService } from '../../services/orders'
import Button from '../../components/UI/Button'
import toast from 'react-hot-toast'

const OrderHistory = () => {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    loadOrders()
  }, [])

  const loadOrders = async () => {
    try {
      const ordersData = await orderService.getUserOrders()
      setOrders(ordersData)
    } catch (error) {
      toast.error('Lỗi khi tải danh sách đơn hàng')
    } finally {
      setLoading(false)
    }
  }

  const getStatusIcon = (status) => {
    const icons = {
      'Pending': <Clock className="text-yellow-500" size={20} />,
      'Confirmed': <CheckCircle className="text-blue-500" size={20} />,
      'Preparing': <Package className="text-orange-500" size={20} />,
      'Ready': <CheckCircle className="text-green-500" size={20} />,
      'OutForDelivery': <Truck className="text-purple-500" size={20} />,
      'Delivered': <CheckCircle className="text-green-600" size={20} />,
      'Cancelled': <XCircle className="text-red-500" size={20} />
    }
    return icons[status] || <Package className="text-gray-500" size={20} />
  }

  const getStatusColor = (status) => {
    const colors = {
      'Pending': 'bg-yellow-100 text-yellow-800',
      'Confirmed': 'bg-blue-100 text-blue-800',
      'Preparing': 'bg-orange-100 text-orange-800',
      'Ready': 'bg-green-100 text-green-800',
      'OutForDelivery': 'bg-purple-100 text-purple-800',
      'Delivered': 'bg-green-100 text-green-800',
      'Cancelled': 'bg-red-100 text-red-800'
    }
    return colors[status] || 'bg-gray-100 text-gray-800'
  }

  const filteredOrders = orders.filter(order => {
    const matchesFilter = filter === 'all' || order.status === filter
    const matchesSearch = order.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.items.some(item => item.productName.toLowerCase().includes(searchTerm.toLowerCase()))
    return matchesFilter && matchesSearch
  })

  const statusCounts = orders.reduce((acc, order) => {
    acc[order.status] = (acc[order.status] || 0) + 1
    acc.all = (acc.all || 0) + 1
    return acc
  }, {})

  const statusFilters = [
    { value: 'all', label: 'Tất cả', count: statusCounts.all || 0 },
    { value: 'Pending', label: 'Chờ xác nhận', count: statusCounts.Pending || 0 },
    { value: 'Confirmed', label: 'Đã xác nhận', count: statusCounts.Confirmed || 0 },
    { value: 'Preparing', label: 'Đang chuẩn bị', count: statusCounts.Preparing || 0 },
    { value: 'OutForDelivery', label: 'Đang giao', count: statusCounts.OutForDelivery || 0 },
    { value: 'Delivered', label: 'Đã giao', count: statusCounts.Delivered || 0 },
    { value: 'Cancelled', label: 'Đã hủy', count: statusCounts.Cancelled || 0 }
  ]

  if (loading) {
    return (
      <div className="container py-8">
        <div className="space-y-4">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="card animate-pulse">
              <div className="flex items-center justify-between">
                <div className="h-4 bg-gray-300 rounded w-1/4"></div>
                <div className="h-6 bg-gray-300 rounded w-20"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="container py-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Lịch sử đơn hàng</h1>
          <p className="text-gray-600">Theo dõi và quản lý đơn hàng của bạn</p>
        </div>

        {/* Filters and Search */}
        <div className="card mb-6">
          <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center">
            {/* Status Filters */}
            <div className="flex flex-wrap gap-2">
              {statusFilters.map(filterItem => (
                <button
                  key={filterItem.value}
                  onClick={() => setFilter(filterItem.value)}
                  className={`
                    px-4 py-2 rounded-full text-sm font-medium transition-colors flex items-center gap-2
                    ${filter === filterItem.value 
                      ? 'bg-primary text-white' 
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }
                  `}
                >
                  {filterItem.label}
                  <span className={`
                    px-1.5 py-0.5 rounded-full text-xs
                    ${filter === filterItem.value 
                      ? 'bg-white text-primary' 
                      : 'bg-gray-300 text-gray-700'
                    }
                  `}>
                    {filterItem.count}
                  </span>
                </button>
              ))}
            </div>

            {/* Search */}
            <div className="relative w-full md:w-auto">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Tìm kiếm đơn hàng..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary w-full md:w-64"
              />
            </div>
          </div>
        </div>

        {/* Orders List */}
        {filteredOrders.length === 0 ? (
          <div className="card text-center py-12">
            <Package className="text-gray-400 mx-auto mb-4" size={64} />
            <h3 className="text-xl font-bold mb-2">
              {searchTerm || filter !== 'all' ? 'Không tìm thấy đơn hàng' : 'Chưa có đơn hàng nào'}
            </h3>
            <p className="text-gray-600 mb-6">
              {searchTerm || filter !== 'all' 
                ? 'Thử thay đổi bộ lọc hoặc từ khóa tìm kiếm' 
                : 'Bắt đầu mua sắm và đặt đơn hàng đầu tiên của bạn!'
              }
            </p>
            <Link to="/menu">
              <Button>Khám phá thực đơn</Button>
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredOrders.map(order => (
              <div key={order.id} className="card hover:shadow-lg transition-shadow">
                {/* Order Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4 pb-4 border-b">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-bold text-lg">#{order.orderNumber}</h3>
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(order.status)}`}>
                        {getStatusIcon(order.status)}
                        <span className="ml-1">{order.status}</span>
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <Calendar size={16} />
                        <span>{new Date(order.createdAt).toLocaleDateString('vi-VN')}</span>
                      </div>
                      <span>•</span>
                      <span>{order.items.length} món</span>
                      <span>•</span>
                      <span className="font-semibold">
                        {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(order.totalAmount)}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Link to={`/orders/${order.id}`}>
                      <Button variant="outline" size="small">
                        Chi tiết
                      </Button>
                    </Link>
                    {order.status === 'Delivered' && (
                      <Button size="small">
                        Đặt lại
                      </Button>
                    )}
                  </div>
                </div>

                {/* Order Items Preview */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold mb-2">Món đã đặt</h4>
                    <div className="space-y-2">
                      {order.items.slice(0, 3).map((item, index) => (
                        <div key={index} className="flex items-center gap-3 text-sm">
                          <img 
                            src={item.imageUrl} 
                            alt={item.productName}
                            className="w-10 h-10 object-cover rounded"
                          />
                          <div className="flex-1">
                            <p className="font-medium">{item.productName}</p>
                            <p className="text-gray-600">Số lượng: {item.quantity}</p>
                          </div>
                          <p className="font-semibold">
                            {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(item.totalPrice)}
                          </p>
                        </div>
                      ))}
                      {order.items.length > 3 && (
                        <p className="text-sm text-gray-600">
                          +{order.items.length - 3} món khác...
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-2">Thông tin giao hàng</h4>
                    <div className="text-sm space-y-1">
                      <p className="font-medium">{order.shippingAddress.addressLine1}</p>
                      {order.shippingAddress.addressLine2 && (
                        <p className="text-gray-600">{order.shippingAddress.addressLine2}</p>
                      )}
                      <p className="text-gray-600">
                        {order.shippingAddress.city}, {order.shippingAddress.state}
                      </p>
                      {order.estimatedDeliveryTime && (
                        <p className="text-green-600 font-medium">
                          Dự kiến: {new Date(order.estimatedDeliveryTime).toLocaleTimeString('vi-VN', { 
                            hour: '2-digit', 
                            minute: '2-digit' 
                          })}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default OrderHistory