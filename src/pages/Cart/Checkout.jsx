import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../../hooks/useCart'
import { useAuth } from '../../hooks/useAuth'
import { orderService } from '../../services/orders'
import CheckoutForm from '../../components/Forms/CheckoutForm'
import Button from '../../components/UI/Button'
import toast from 'react-hot-toast'

const Checkout = () => {
  const { items, getCartTotal, clearCart } = useCart()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)

  const handleSubmitOrder = async (formData) => {
    if (items.length === 0) {
      toast.error('Giỏ hàng trống!')
      return
    }

    setLoading(true)

    try {
      const orderData = {
        items: items.map(item => ({
          productId: item.id,
          productName: item.name,
          quantity: item.quantity,
          unitPrice: item.price,
          totalPrice: item.price * item.quantity
        })),
        shippingAddress: formData.shippingAddress,
        paymentMethod: formData.paymentMethod,
        customerNotes: formData.notes,
        contactEmail: formData.email,
        contactPhone: formData.phone,
        totalAmount: getCartTotal() * 1.1 // Including tax
      }

      const order = await orderService.createOrder(orderData)
      
      // Clear cart after successful order
      clearCart()
      
      toast.success('Đặt hàng thành công!')
      navigate(`/orders/${order.id}`)
      
    } catch (error) {
      toast.error(error.response?.data?.message || 'Đặt hàng thất bại')
    } finally {
      setLoading(false)
    }
  }

  if (items.length === 0) {
    return (
      <div className="container py-12">
        <div className="text-center max-w-md mx-auto">
          <div className="bg-gray-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
            <span className="text-2xl">🛒</span>
          </div>
          <h2 className="text-2xl font-bold mb-4">Giỏ hàng trống</h2>
          <p className="text-gray-600 mb-8">
            Bạn cần thêm sản phẩm vào giỏ hàng trước khi thanh toán.
          </p>
          <Button onClick={() => navigate('/menu')}>
            Khám phá thực đơn
          </Button>
        </div>
      </div>
    )
  }

  const subtotal = getCartTotal()
  const tax = subtotal * 0.1
  const total = subtotal + tax

  return (
    <div className="container py-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Thanh toán</h1>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <div className="lg:col-span-2">
            <CheckoutForm 
              onSubmit={handleSubmitOrder}
              loading={loading}
            />
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="card sticky top-24">
              <h2 className="text-xl font-bold mb-6">Đơn hàng của bạn</h2>

              {/* Order Items */}
              <div className="space-y-4 mb-6">
                {items.map(item => (
                  <div key={item.id} className="flex items-center gap-3">
                    <img 
                      src={item.imageUrl} 
                      alt={item.name}
                      className="w-12 h-12 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <h3 className="font-semibold text-sm">{item.name}</h3>
                      <p className="text-gray-600 text-sm">Số lượng: {item.quantity}</p>
                    </div>
                    <p className="font-semibold text-sm">
                      {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(item.price * item.quantity)}
                    </p>
                  </div>
                ))}
              </div>

              {/* Order Totals */}
              <div className="space-y-3 border-t pt-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">Tạm tính:</span>
                  <span>{new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Phí vận chuyển:</span>
                  <span className="text-green-600">Miễn phí</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Thuế (VAT 10%):</span>
                  <span>{new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(tax)}</span>
                </div>
                <hr />
                <div className="flex justify-between text-lg font-bold">
                  <span>Tổng cộng:</span>
                  <span className="text-primary">
                    {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(total)}
                  </span>
                </div>
              </div>

              {/* Delivery Estimate */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-6">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-blue-600">🚚</span>
                  <span className="font-semibold text-blue-800">Giao hàng nhanh</span>
                </div>
                <p className="text-blue-700 text-sm">
                  Dự kiến giao hàng trong 30-45 phút
                </p>
              </div>

              {/* Security Badge */}
              <div className="flex items-center justify-center gap-2 mt-6 pt-6 border-t text-sm text-gray-600">
                <span className="text-green-600">🔒</span>
                <span>Thanh toán an toàn & bảo mật</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Checkout