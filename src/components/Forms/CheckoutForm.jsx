import React, { useState } from 'react'
import { CreditCard, MapPin, User, Lock } from 'lucide-react'
import Button from '../UI/Button'

const CheckoutForm = ({ onSubmit, loading }) => {
  const [formData, setFormData] = useState({
    // Shipping Information
    shippingAddress: {
      addressLine1: '',
      addressLine2: '',
      city: '',
      state: '',
      zipCode: '',
      country: 'Vietnam'
    },
    // Payment Information
    paymentMethod: 'MoMo',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardHolder: '',
    // Contact Information
    email: '',
    phone: '',
    notes: ''
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    if (name.includes('.')) {
      const [parent, child] = name.split('.')
      setFormData(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: value
        }
      }))
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }))
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit(formData)
  }

  const paymentMethods = [
    { value: 'MoMo', label: 'Ví MoMo', icon: '💜' },
    { value: 'CreditCard', label: 'Thẻ tín dụng', icon: '💳' },
    { value: 'PayPal', label: 'PayPal', icon: '🔵' },
    { value: 'Cash', label: 'Tiền mặt', icon: '💵' }
  ]

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Shipping Information */}
      <div className="card">
        <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
          <MapPin className="text-primary" size={24} />
          Thông tin giao hàng
        </h2>

        <div className="grid md:grid-cols-2 gap-4">
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Địa chỉ *
            </label>
            <input
              type="text"
              name="shippingAddress.addressLine1"
              value={formData.shippingAddress.addressLine1}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="Số nhà, tên đường"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Địa chỉ bổ sung
            </label>
            <input
              type="text"
              name="shippingAddress.addressLine2"
              value={formData.shippingAddress.addressLine2}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="Tòa nhà, số phòng, hướng dẫn thêm..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Thành phố *
            </label>
            <input
              type="text"
              name="shippingAddress.city"
              value={formData.shippingAddress.city}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="Thành phố"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Quận/Huyện *
            </label>
            <input
              type="text"
              name="shippingAddress.state"
              value={formData.shippingAddress.state}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="Quận/Huyện"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Mã bưu điện *
            </label>
            <input
              type="text"
              name="shippingAddress.zipCode"
              value={formData.shippingAddress.zipCode}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="Mã bưu điện"
            />
          </div>
        </div>
      </div>

      {/* Contact Information */}
      <div className="card">
        <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
          <User className="text-primary" size={24} />
          Thông tin liên hệ
        </h2>

        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email *
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="email@example.com"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Số điện thoại *
            </label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="0901234567"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Ghi chú đơn hàng
            </label>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              rows="3"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="Ghi chú cho người giao hàng, hướng dẫn địa chỉ..."
            />
          </div>
        </div>
      </div>

      {/* Payment Method */}
      <div className="card">
        <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
          <CreditCard className="text-primary" size={24} />
          Phương thức thanh toán
        </h2>

        <div className="space-y-4">
          {/* Payment Method Selection */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
            {paymentMethods.map(method => (
              <label key={method.value} className="relative">
                <input
                  type="radio"
                  name="paymentMethod"
                  value={method.value}
                  checked={formData.paymentMethod === method.value}
                  onChange={handleChange}
                  className="sr-only"
                />
                <div className={`
                  border-2 rounded-lg p-3 text-center cursor-pointer transition-all
                  ${formData.paymentMethod === method.value 
                    ? 'border-primary bg-primary bg-opacity-10' 
                    : 'border-gray-300 hover:border-gray-400'
                  }
                `}>
                  <div className="text-2xl mb-1">{method.icon}</div>
                  <div className="text-sm font-medium">{method.label}</div>
                </div>
              </label>
            ))}
          </div>

          {/* Credit Card Form (Conditional) */}
          {formData.paymentMethod === 'CreditCard' && (
            <div className="border-t pt-6 space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Số thẻ *
                  </label>
                  <div className="relative">
                    <CreditCard className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                    <input
                      type="text"
                      name="cardNumber"
                      value={formData.cardNumber}
                      onChange={handleChange}
                      required
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="1234 5678 9012 3456"
                      maxLength="19"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Chủ thẻ *
                  </label>
                  <input
                    type="text"
                    name="cardHolder"
                    value={formData.cardHolder}
                    onChange={handleChange}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="NGUYEN VAN A"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Ngày hết hạn *
                  </label>
                  <input
                    type="text"
                    name="expiryDate"
                    value={formData.expiryDate}
                    onChange={handleChange}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="MM/YY"
                    maxLength="5"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    CVV *
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                    <input
                      type="text"
                      name="cvv"
                      value={formData.cvv}
                      onChange={handleChange}
                      required
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="123"
                      maxLength="3"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Payment Security Note */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <Lock className="text-blue-600 mt-0.5 flex-shrink-0" size={16} />
              <div>
                <p className="text-blue-800 text-sm font-medium">
                  Thanh toán an toàn
                </p>
                <p className="text-blue-700 text-xs">
                  Thông tin thanh toán của bạn được mã hóa và bảo mật. Chúng tôi không lưu trữ thông tin thẻ của bạn.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Submit Button */}
      <div className="flex justify-end">
        <Button
          type="submit"
          loading={loading}
          size="large"
          className="min-w-[200px]"
        >
          <Lock size={16} className="mr-2" />
          Hoàn tất đơn hàng
        </Button>
      </div>
    </form>
  )
}

export default CheckoutForm