import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { AppProvider } from './context/AppContext';

// Components
import Header from './components/Layout/Header';
import Footer from './components/Layout/Footer';
import MobileBottomNav from './components/Layout/MobileBottomNav';
import ConnectionStatus from './components/UI/ConnectionStatus';
import Loading from './components/UI/Loading';
import Notification from './components/UI/Notification';

// Auth Components
import ProtectedRoute from './components/Auth/ProtectedRoute';
import AdminRoute from './components/Auth/AdminRoute';

// Public Pages
import Home from './pages/Public/Home';
import Menu from './pages/Public/Menu';
import ProductDetail from './pages/Public/ProductDetail';

// Auth Pages
import Login from './pages/Auth/Login';
import Register from './pages/Auth/Register';
import ForgotPassword from './pages/Auth/ForgotPassword';
import ResetPassword from './pages/Auth/ResetPassword';

// User Pages
import Profile from './pages/User/Profile';
import OrderHistory from './pages/User/OrderHistory';
import OrderDetail from './pages/User/OrderDetail';

// Cart Pages
import CartPage from './pages/Cart/CartPage';
import Checkout from './pages/Cart/Checkout';

// Admin Pages
import Dashboard from './pages/Admin/Dashboard';
import Products from './pages/Admin/Products';
import Orders from './pages/Admin/Orders';
import Users from './pages/Admin/Users';

// Services
import { healthCheckService } from './services/health-check';
import './App.css';

function App() {
  const [systemStatus, setSystemStatus] = useState({
    isChecking: true,
    isSystemHealthy: false,
    lastHealthCheck: null,
    connectionError: null
  });

  const [globalLoading, setGlobalLoading] = useState(false);
  const [notification, setNotification] = useState({
    show: false,
    message: '',
    type: 'info' // 'info', 'success', 'warning', 'error'
  });

  // Kiểm tra sức khỏe hệ thống khi ứng dụng khởi động
  useEffect(() => {
    checkSystemHealth();
    
    // Kiểm tra định kỳ mỗi 5 phút
    const healthCheckInterval = setInterval(checkSystemHealth, 5 * 60 * 1000);
    
    return () => clearInterval(healthCheckInterval);
  }, []);

  const checkSystemHealth = async () => {
    try {
      setSystemStatus(prev => ({ ...prev, isChecking: true }));
      
      const health = await healthCheckService.checkBackendHealth();
      
      setSystemStatus({
        isChecking: false,
        isSystemHealthy: health.status === 'healthy' || health.status === 'degraded',
        lastHealthCheck: new Date().toISOString(),
        connectionError: health.status === 'unhealthy' ? health.error : null
      });

      // Chỉ hiển thị cảnh báo nếu hệ thống hoàn toàn không hoạt động
      if (health.status === 'unhealthy') {
        showNotification(
          'Hệ thống đang gặp sự cố kết nối. Một số tính năng có thể không khả dụng.',
          'warning'
        );
      }

    } catch (error) {
      console.error('Health check failed:', error);
      setSystemStatus({
        isChecking: false,
        isSystemHealthy: false, // Cho phép ứng dụng chạy ngay cả khi health check fail
        lastHealthCheck: new Date().toISOString(),
        connectionError: 'Không thể kết nối đến máy chủ'
      });
      
      // SỬA: Chỉ hiển thị warning, không phải error
      showNotification(
        'Mất kết nối đến máy chủ. Ứng dụng đang chạy ở chế độ giới hạn.',
        'warning'
      );
    }
  };

  const showNotification = (message, type = 'info') => {
    setNotification({
      show: true,
      message,
      type
    });

    // Tự động ẩn thông báo sau 5 giây
    setTimeout(() => {
      setNotification(prev => ({ ...prev, show: false }));
    }, 5000);
  };

  const hideNotification = () => {
    setNotification(prev => ({ ...prev, show: false }));
  };

  const handleRetryConnection = () => {
    checkSystemHealth();
    showNotification('Đang thử kết nối lại...', 'info');
  };

  // Hiển thị màn hình loading toàn bộ ứng dụng
  if (globalLoading) {
    return (
      <div className="app-loading">
        <Loading size="large" message="Đang tải ứng dụng..." />
      </div>
    );
  }

  return (
    <AppProvider 
      value={{ 
        systemStatus, 
        showNotification, 
        hideNotification,
        setGlobalLoading 
      }}
    >
      <AuthProvider>
        <CartProvider>
          <div className="app">
            {/* Hiển thị trạng thái kết nối - luôn hiển thị nhưng không chiếm diện tích */}
            <ConnectionStatus 
              showDetails={false}
              autoRefresh={true}
              position="top-right"
              onRetryConnection={handleRetryConnection}
            />

            {/* Thông báo toàn cục */}
            {notification.show && (
              <Notification
                message={notification.message}
                type={notification.type}
                onClose={hideNotification}
                autoHide={true}
                duration={5000}
              />
            )}

            {/* Header - Ẩn khi đang checkout */}
            <Routes>
              <Route path="/checkout" element={null} />
              <Route path="*" element={<Header />} />
            </Routes>

            {/* Nội dung chính */}
            <main className="main-content">
              <Routes>
                {/* Public Routes */}
                <Route path="/" element={<Home />} />
                <Route path="/menu" element={<Menu />} />
                <Route path="/product/:id" element={<ProductDetail />} />

                {/* Auth Routes */}
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/forgot-password" element={<ForgotPassword />} />
                <Route path="/reset-password" element={<ResetPassword />} />

                {/* Protected User Routes */}
                <Route
                  path="/profile"
                  element={
                    <ProtectedRoute>
                      <Profile />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/orders"
                  element={
                    <ProtectedRoute>
                      <OrderHistory />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/orders/:orderId"
                  element={
                    <ProtectedRoute>
                      <OrderDetail />
                    </ProtectedRoute>
                  }
                />

                {/* Cart Routes */}
                <Route
                  path="/cart"
                  element={
                    <ProtectedRoute>
                      <CartPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/checkout"
                  element={
                    <ProtectedRoute>
                      <Checkout />
                    </ProtectedRoute>
                  }
                />

                {/* Admin Routes */}
                <Route
                  path="/admin"
                  element={
                    <AdminRoute>
                      <Dashboard />
                    </AdminRoute>
                  }
                />
                <Route
                  path="/admin/products"
                  element={
                    <AdminRoute>
                      <Products />
                    </AdminRoute>
                  }
                />
                <Route
                  path="/admin/orders"
                  element={
                    <AdminRoute>
                      <Orders />
                    </AdminRoute>
                  }
                />
                <Route
                  path="/admin/users"
                  element={
                    <AdminRoute>
                      <Users />
                    </AdminRoute>
                  }
                />

                {/* Fallback Routes */}
                <Route path="/home" element={<Navigate to="/" replace />} />
                <Route path="/products" element={<Navigate to="/menu" replace />} />
                
                {/* 404 Route */}
                <Route 
                  path="*" 
                  element={
                    <div className="page-not-found">
                      <div className="not-found-content">
                        <h1>404</h1>
                        <p>Trang bạn tìm kiếm không tồn tại</p>
                        <button 
                          className="btn-primary"
                          onClick={() => window.location.href = '/'}
                        >
                          Về trang chủ
                        </button>
                      </div>
                    </div>
                  } 
                />
              </Routes>
            </main>

            {/* Footer - Ẩn khi đang checkout và trên mobile */}
            <Routes>
              <Route path="/checkout" element={null} />
              <Route path="*" element={
                <>
                  <Footer />
                  <MobileBottomNav />
                </>
              } />
            </Routes>

            {/* System Status Overlay - Chỉ hiển thị khi có vấn đề nghiêm trọng */}
            {/* SỬA: Ẩn overlay này để không làm phiền người dùng */}
            {false && !systemStatus.isChecking && !systemStatus.isSystemHealthy && (
              <div className="system-status-overlay">
                <div className="status-alert">
                  <div className="alert-icon">⚠️</div>
                  <div className="alert-content">
                    <h4>Mất kết nối máy chủ</h4>
                    <p>Ứng dụng đang hoạt động ở chế độ offline. Một số tính năng có thể bị hạn chế.</p>
                    <div className="alert-actions">
                      <button 
                        className="btn-secondary"
                        onClick={handleRetryConnection}
                      >
                        Thử lại
                      </button>
                      <button 
                        className="btn-primary"
                        onClick={() => window.location.reload()}
                      >
                        Tải lại trang
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </CartProvider>
      </AuthProvider>
    </AppProvider>
  );
}

export default App;