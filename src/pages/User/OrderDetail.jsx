import React, { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { 
  ArrowLeft, 
  Package, 
  CheckCircle, 
  Clock, 
  Truck, 
  MapPin, 
  CreditCard,
  Phone,
  Mail
} from 'lucide-react'
import { orderService } from '../../services/orders'
import Button from '../../components/UI/Button'
import toast from 'react-hot-toast'

const OrderDetail = () => {
  const { id } = useParams()
  const [order, setOrder] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadOrder()
  }, [id])

  const loadOrder = async () => {
    try {
      const orderData = await orderService.getOrderById(id)
      setOrder(orderData)
    } catch (error) {
      toast.error('Lỗi khi tải thông tin đơn hàng')
    } finally {
      setLoading(false)
    }
  }

  const getStatusSteps = (currentStatus) => {
    const steps = [
      { status: 'Pending', label: 'Chờ xác nhận', icon: Clock },
      { status: 'Confirmed', label: 'Đã xác nhận', icon: CheckCircle },
      { status: 'Preparing', label: 'Đang chuẩn bị', icon: Package },
      { status: 'OutForDelivery', label: 'Đang giao hàng', icon: Truck },
      { status: 'Delivered', label: 'Đã giao hàng', icon: CheckCircle }
    ]

    const currentIndex = steps.findIndex(step => step.status === currentStatus)
    
    return steps.map((step, index) => ({
      ...step,
      completed: index <= currentIndex,
      active: index === currentIndex
    }))
  }

  if (loading) {
    return (
      <div className="container py-8">
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="h-8 bg-gray-300 rounded w-1/3 animate-pulse"></div>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="h-20 bg-gray-300 rounded animate-pulse"></div>
              ))}
            </div>
            <div className="space-y-4">
              <div className="h-48 bg-gray-300 rounded animate-pulse"></div>
              <div className="h-32 bg-gray-300 rounded animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (!order) {
    return (
      <div className="container py-8 text-center">
        <h2 className="text-2xl font-bold mb-4">Đơn hàng không tồn tại</h2>
        <Link to="/orders">
          <Button>
            <ArrowLeft size={16} className="mr-2" />
            Quay lại danh sách đơn hàng
          </Button>
        </Link>
      </div>
    )
  }

  const statusSteps = getStatusSteps(order.status)

  return (
    <div className="container py-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Link to="/orders">
              <Button variant="outline" size="small">
                <ArrowLeft size={16} className="mr-2" />
                Quay lại
              </Button>
            </Link>
            <div>
              <h1 className="text-3xl font-bold">Đơn hàng #{order.orderNumber}</h1>
              <p className="text-gray-600">
                Đặt lúc {new Date(order.createdAt).toLocaleDateString('vi-VN', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </p>
            </div>
          </div>

          <div className="text-right">
            <p className="text-2xl font-bold text-primary">
              {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(order.totalAmount)}
            </p>
            <p className="text-sm text-gray-600">Tổng thanh toán</p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="md:col-span-2 space-y-6">
            {/* Order Status Timeline */}
            <div className="card">
              <h2 className="text-xl font-bold mb-6">Trạng thái đơn hàng</h2>
              
              <div className="space-y-4">
                {statusSteps.map((step, index) => {
                  const IconComponent = step.icon
                  return (
                    <div key={step.status} className="flex items-center gap-4">
                      <div className={`
                        w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0
                        ${step.completed 
                          ? 'bg-green-100 text-green-600' 
                          : step.active
                            ? 'bg-primary text-white'
                            : 'bg-gray-100 text-gray-400'
                        }
                      `}>
                        <IconComponent size={24} />
                      </div>
                      
                      <div className="flex-1">
                        <p className={`font-semibold ${
                          step.completed ? 'text-green-600' : 
                          step.active ? 'text-primary' : 'text-gray-400'
                        }`}>
                          {step.label}
                        </p>
                        {step.completed && order.statusHistory.find(h => h.status === step.status) && (
                          <p className="text-sm text-gray-600">
                            {new Date(
                              order.statusHistory.find(h => h.status === step.status).statusChangedAt
                            ).toLocaleString('vi-VN')}
                          </p>
                        )}
                      </div>

                      {index < statusSteps.length - 1 && (
                        <div className={`
                          w-0.5 h-8 ml-5
                          ${step.completed ? 'bg-green-200' : 'bg-gray-200'}
                        `} />
                      )}
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Order Items */}
            <div className="card">
              <h2 className="text-xl font-bold mb-6">Chi tiết đơn hàng</h2>
              
              <div className="space-y-4">
                {order.items.map((item, index) => (
                  <div key={index} className="flex items-center gap-4 py-4 border-b last:border-b-0">
                    <img 
                      src={item.imageUrl} 
                      alt={item.productName}
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                    
                    <div className="flex-1">
                      <h3 className="font-semibold">{item.productName}</h3>
                      {item.specialInstructions && (
                        <p className="text-sm text-gray-600">Ghi chú: {item.specialInstructions}</p>
                      )}
                    </div>

                    <div className="text-right">
                      <p className="font-semibold">
                        {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(item.unitPrice)}
                      </p>
                      <p className="text-gray-600">Số lượng: {item.quantity}</p>
                      <p className="font-semibold text-lg">
                        {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(item.totalPrice)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Order Summary */}
              <div className="border-t mt-6 pt-6 space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Tạm tính:</span>
                  <span>{new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(order.subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Phí vận chuyển:</span>
                  <span className="text-green-600">Miễn phí</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Thuế (VAT):</span>
                  <span>{new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(order.tax)}</span>
                </div>
                <div className="flex justify-between text-lg font-bold border-t pt-3">
                  <span>Tổng cộng:</span>
                  <span className="text-primary">
                    {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(order.totalAmount)}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Delivery Information */}
            <div className="card">
              <h3 className="font-bold mb-4 flex items-center gap-2">
                <MapPin className="text-primary" size={20} />
                Thông tin giao hàng
              </h3>
              
              <div className="space-y-3 text-sm">
                <div>
                  <p className="font-semibold">{order.shippingAddress.addressLine1}</p>
                  {order.shippingAddress.addressLine2 && (
                    <p className="text-gray-600">{order.shippingAddress.addressLine2}</p>
                  )}
                  <p className="text-gray-600">
                    {order.shippingAddress.city}, {order.shippingAddress.state}
                  </p>
                  <p className="text-gray-600">{order.shippingAddress.zipCode}</p>
                </div>

                {order.estimatedDeliveryTime && (
                  <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                    <p className="font-semibold text-green-800">Dự kiến giao hàng</p>
                    <p className="text-green-700">
                      {new Date(order.estimatedDeliveryTime).toLocaleString('vi-VN', {
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </p>
                  </div>
                )}

                {order.customerNotes && (
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                    <p className="font-semibold text-blue-800">Ghi chú</p>
                    <p className="text-blue-700">{order.customerNotes}</p>
                  </div>
                )}
              </div>
            </div>

            {/* Payment Information */}
            <div className="card">
              <h3 className="font-bold mb-4 flex items-center gap-2">
                <CreditCard className="text-primary" size={20} />
                Thanh toán
              </h3>
              
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Phương thức:</span>
                  <span className="font-semibold">{order.paymentMethod}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Trạng thái:</span>
                  <span className={`font-semibold ${
                    order.paymentStatus === 'Completed' ? 'text-green-600' : 'text-yellow-600'
                  }`}>
                    {order.paymentStatus}
                  </span>
                </div>
                {order.paymentDate && (
                  <div className="flex justify-between">
                    <span className="text-gray-600">Thanh toán lúc:</span>
                    <span className="font-semibold">
                      {new Date(order.paymentDate).toLocaleTimeString('vi-VN')}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Support */}
            <div className="card bg-primary bg-opacity-10 border-primary border-opacity-20">
              <h3 className="font-bold mb-4">Cần hỗ trợ?</h3>
              
              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-2">
                  <Phone size={16} />
                  <span>1900 1234</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail size={16} />
                  <span>support@foodexpress.com</span>
                </div>
                <p className="text-gray-600 text-xs">
                  Đội ngũ hỗ trợ của chúng tôi sẵn sàng giúp đỡ bạn 24/7.
                </p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col gap-3">
              {order.status === 'Delivered' && (
                <Button className="w-full">
                  Đặt lại đơn hàng này
                </Button>
              )}
              
              <Button variant="outline" className="w-full">
                In hóa đơn
              </Button>
              
              <Link to="/menu" className="w-full">
                <Button variant="outline" className="w-full">
                  Tiếp tục mua sắm
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default OrderDetail