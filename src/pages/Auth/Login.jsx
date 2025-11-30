// src/pages/Auth/Login.jsx (thêm vào component hiện có)
import React, { useState, useEffect } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import LoginForm from '../../components/Forms/LoginForm'
import Loading from '../../components/UI/Loading'

const Login = () => {
  const { login, isAuthenticated, loading, error, backendStatus } = useAuth()
  const [submitLoading, setSubmitLoading] = useState(false)
  const [loginError, setLoginError] = useState('')
  const navigate = useNavigate()
  const location = useLocation()

  const from = location.state?.from?.pathname || '/'

  useEffect(() => {
    if (isAuthenticated) {
      navigate(from, { replace: true })
    }
  }, [isAuthenticated, navigate, from])

  useEffect(() => {
    if (error) {
      setLoginError(error)
    }
  }, [error])

  const handleSubmit = async (formData) => {
    try {
      setSubmitLoading(true)
      setLoginError('')
      console.log('📝 Login Page: Submitting form with:', { email: formData.email })

      await login(formData.email, formData.password)
      
      console.log('✅ Login Page: Login successful, redirecting to:', from)
      navigate(from, { replace: true })
    } catch (error) {
      console.error('❌ Login Page: Login failed:', error.message)
      setLoginError(error.message)
    } finally {
      setSubmitLoading(false)
    }
  }

  const clearError = () => {
    setLoginError('')
  }

  if (loading) {
    return <Loading text="Đang khởi tạo..." />
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        {/* 🔥 THÊM: Backend status indicator */}
        {backendStatus === 'disconnected' && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-4">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <h3 className="text-sm font-medium text-yellow-800">
                  Chế độ Demo
                </h3>
                <div className="mt-2 text-sm text-yellow-700">
                  <p>
                    Backend services đang tắt. Ứng dụng đang chạy ở chế độ mock.
                  </p>
                  <p className="mt-1 font-medium">
                    Tài khoản demo: admin@foodapp.com / admin123
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            Đăng nhập vào tài khoản
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Hoặc{' '}
            <Link
              to="/register"
              className="font-medium text-primary hover:text-primary-dark"
            >
              đăng ký tài khoản mới
            </Link>
          </p>
        </div>

        <LoginForm
          onSubmit={handleSubmit}
          loading={submitLoading}
          error={loginError}
          onClearError={clearError}
        />

        {/* 🔥 THÊM: Demo accounts info */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h4 className="text-sm font-medium text-blue-800 mb-2">
            Tài khoản demo:
          </h4>
          <div className="text-sm text-blue-700 space-y-1">
            <p><strong>Admin:</strong> admin@foodapp.com / admin123</p>
            <p><strong>Customer:</strong> customer1@gmail.com / customer123</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login