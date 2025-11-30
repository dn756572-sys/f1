import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Mail, ArrowLeft } from 'lucide-react'
import Button from '../../components/UI/Button'
import toast from 'react-hot-toast'

const ForgotPassword = () => {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [emailSent, setEmailSent] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!email) {
      toast.error('Vui lòng nhập email của bạn')
      return
    }

    setLoading(true)

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      setEmailSent(true)
      toast.success('Liên kết đặt lại mật khẩu đã được gửi đến email của bạn!')
    } catch (error) {
      toast.error('Có lỗi xảy ra. Vui lòng thử lại sau.')
    } finally {
      setLoading(false)
    }
  }

  if (emailSent) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12">
        <div className="max-w-md w-full space-y-8">
          <div className="text-center">
            <Link to="/" className="inline-flex items-center gap-2 mb-8">
              <div className="w-8 h-8 bg-primary rounded-full"></div>
              <span className="text-2xl font-bold text-primary">FoodExpress</span>
            </Link>
            
            <div className="bg-green-100 border border-green-200 rounded-lg p-6 mb-6">
              <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="text-white" size={24} />
              </div>
              <h2 className="text-xl font-bold text-green-800 mb-2">Email đã được gửi!</h2>
              <p className="text-green-700">
                Chúng tôi đã gửi liên kết đặt lại mật khẩu đến <strong>{email}</strong>. 
                Vui lòng kiểm tra hộp thư của bạn.
              </p>
            </div>

            <div className="space-y-4">
              <Link to="/login" className="block">
                <Button className="w-full">
                  <ArrowLeft size={16} className="mr-2" />
                  Quay lại đăng nhập
                </Button>
              </Link>
              
              <p className="text-sm text-gray-600">
                Không nhận được email?{' '}
                <button
                  onClick={() => setEmailSent(false)}
                  className="text-primary hover:text-primary-dark font-medium"
                >
                  Gửi lại
                </button>
              </p>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12">
      <div className="max-w-md w-full space-y-8">
        {/* Header */}
        <div className="text-center">
          <Link to="/" className="inline-flex items-center gap-2 mb-8">
            <div className="w-8 h-8 bg-primary rounded-full"></div>
            <span className="text-2xl font-bold text-primary">FoodExpress</span>
          </Link>
          
          <h2 className="text-3xl font-bold">Quên mật khẩu</h2>
          <p className="mt-2 text-gray-600">
            Nhập email của bạn để nhận liên kết đặt lại mật khẩu
          </p>
        </div>

        {/* Form */}
        <form className="card space-y-6" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
              Email
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="Nhập email của bạn"
              />
            </div>
          </div>

          <Button
            type="submit"
            loading={loading}
            className="w-full"
            size="large"
          >
            Gửi liên kết đặt lại mật khẩu
          </Button>

          <div className="text-center">
            <Link to="/login" className="text-primary hover:text-primary-dark font-semibold flex items-center justify-center gap-2">
              <ArrowLeft size={16} />
              Quay lại đăng nhập
            </Link>
          </div>
        </form>

        {/* Help Text */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p className="text-sm text-blue-800 text-center">
            Liên kết đặt lại mật khẩu sẽ có hiệu lực trong 1 giờ. 
            Nếu bạn không thấy email, hãy kiểm tra thư mục spam.
          </p>
        </div>
      </div>
    </div>
  )
}

export default ForgotPassword