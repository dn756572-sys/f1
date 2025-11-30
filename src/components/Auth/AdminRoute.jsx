import React from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import Loading from '../UI/Loading'

const AdminRoute = ({ children }) => {
  const { isAuthenticated, user, isAdmin, loading } = useAuth() // 🔥 THÊM isAdmin
  const location = useLocation()

  console.log('🛡️ AdminRoute check:', { 
    isAuthenticated, 
    user: user?.email, 
    isAdmin,
    userRole: user?.role,
    userRoles: user?.roles 
  })

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loading text="Đang xác thực quyền truy cập..." />
      </div>
    )
  }

  if (!isAuthenticated) {
    // Redirect to login page with return url
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  // 🔥 SỬA: Sử dụng isAdmin từ context thay vì tự tính toán
  if (!isAdmin) {
    console.log('🚫 AdminRoute: Access denied for user:', user?.email)
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="max-w-md w-full mx-4">
          <div className="bg-white rounded-lg shadow-lg p-6 text-center">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">Truy cập bị từ chối</h2>
            <p className="text-gray-600 mb-4">
              Bạn không có quyền truy cập trang quản trị. Vui lòng liên hệ quản trị viên nếu bạn cần truy cập.
            </p>
            <button
              onClick={() => window.history.back()}
              className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-primary-dark transition-colors"
            >
              Quay lại
            </button>
          </div>
        </div>
      </div>
    )
  }

  console.log('✅ AdminRoute: Access granted for admin user:', user?.email)
  return children
}

export default AdminRoute