import React from 'react';
import { useHealthCheck } from '../../hooks/useHealthCheck';
import './ConnectionStatus.css';

const StatusIndicator = ({ status, size = 'small' }) => {
  const getStatusColor = () => {
    switch (status) {
      case 'healthy': return '#10b981';
      case 'degraded': return '#f59e0b';
      case 'checking': return '#f59e0b';
      case 'unhealthy': return '#ef4444';
      case 'error': return '#ef4444';
      default: return '#6b7280';
    }
  };

  const getStatusText = () => {
    switch (status) {
      case 'healthy': return 'Hoạt động tốt';
      case 'degraded': return 'Giảm hiệu suất';
      case 'checking': return 'Đang kiểm tra';
      case 'unhealthy': return 'Mất kết nối';
      case 'error': return 'Lỗi hệ thống';
      default: return 'Không xác định';
    }
  };

  return (
    <div className={`status-indicator status-${size}`}>
      <div 
        className="status-dot"
        style={{ backgroundColor: getStatusColor() }}
      />
      <span className="status-text">{getStatusText()}</span>
    </div>
  );
};

const ServiceStatus = ({ serviceName, status }) => (
  <div className="service-status">
    <div className="service-info">
      <span className="service-name">{serviceName}</span>
      <StatusIndicator status={status.status} />
      {status.via && (
        <span className="service-via">({status.via})</span>
      )}
    </div>
    {status.error && (
      <div className="service-error">
        <small>{status.error}</small>
      </div>
    )}
    {status.timestamp && (
      <div className="service-timestamp">
        <small>Cập nhật: {new Date(status.timestamp).toLocaleTimeString()}</small>
      </div>
    )}
  </div>
);

export const ConnectionStatus = ({ 
  showDetails = false, 
  autoRefresh = true,
  position = 'top-right',
  compact = false,
  onRetryConnection
}) => {
  const { 
    healthStatus, 
    refreshHealthCheck, 
    overallStatus,
    isChecking 
  } = useHealthCheck(autoRefresh);

  const handleRefresh = () => {
    refreshHealthCheck();
    if (onRetryConnection) {
      onRetryConnection();
    }
  };

  // Hiển thị compact version
  if (compact) {
    return (
      <div className={`connection-status-compact position-${position}`}>
        <StatusIndicator status={overallStatus} />
      </div>
    );
  }

  // Hiển thị minimal version
  if (!showDetails) {
    return (
      <div className={`connection-status-mini position-${position}`}>
        <StatusIndicator status={overallStatus} />
        {overallStatus !== 'healthy' && (
          <button 
            className="refresh-btn-mini"
            onClick={handleRefresh}
            disabled={isChecking}
            title="Thử kết nối lại"
          >
            {isChecking ? '⟳' : '↻'}
          </button>
        )}
      </div>
    );
  }

  // Hiển thị full details
  return (
    <div className="connection-status-details">
      <div className="health-header">
        <h4>Trạng thái hệ thống</h4>
        <div className="header-actions">
          <StatusIndicator status={overallStatus} size="medium" />
          <button 
            className="refresh-btn"
            onClick={handleRefresh}
            disabled={isChecking}
          >
            {isChecking ? 'Đang kiểm tra...' : 'Làm mới'}
          </button>
        </div>
      </div>

      <div className="health-section">
        <h5>Backend Server</h5>
        <ServiceStatus 
          serviceName="API Gateway" 
          status={healthStatus.backend} 
        />
        {healthStatus.backend.details?.healthyServices && (
          <div className="degraded-info">
            <small>
              {healthStatus.backend.details.healthyServices} service đang hoạt động
            </small>
          </div>
        )}
      </div>

      <div className="health-section">
        <h5>Services Quan Trọng</h5>
        {healthStatus.criticalServices && Object.entries(healthStatus.criticalServices).map(([service, status]) => (
          <ServiceStatus 
            key={service}
            serviceName={formatServiceName(service)} 
            status={status} 
          />
        ))}
      </div>

      <div className="health-section">
        <h5>Tất cả Microservices</h5>
        {Object.entries(healthStatus.services).map(([service, status]) => (
          <ServiceStatus 
            key={service}
            serviceName={formatServiceName(service)} 
            status={status} 
          />
        ))}
      </div>

      <div className="health-section">
        <h5>Cơ sở dữ liệu</h5>
        <StatusIndicator status={healthStatus.database.status} size="medium" />
        {healthStatus.database.error && (
          <div className="database-error">
            <small>Lỗi: {healthStatus.database.error}</small>
          </div>
        )}
      </div>

      {healthStatus.lastChecked && (
        <div className="last-checked">
          <small>Kiểm tra lúc: {new Date(healthStatus.lastChecked).toLocaleString()}</small>
        </div>
      )}

      {/* Thêm troubleshooting tips */}
      {overallStatus !== 'healthy' && (
        <div className="troubleshooting-tips">
          <h6>Khắc phục sự cố:</h6>
          <ul>
            <li>Kiểm tra kết nối internet</li>
            <li>Đảm bảo backend services đang chạy</li>
            <li>Thử làm mới trang</li>
            {overallStatus === 'degraded' && (
              <li>Một số tính năng có thể không khả dụng</li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
};

const formatServiceName = (service) => {
  const names = {
    user: 'Quản lý người dùng',
    catalog: 'Danh mục sản phẩm',
    order: 'Quản lý đơn hàng',
    payment: 'Thanh toán',
    notification: 'Thông báo'
  };
  return names[service] || service;
};

export default ConnectionStatus;