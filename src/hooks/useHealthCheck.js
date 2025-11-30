// src/hooks/useHealthCheck.js
import { useState, useEffect, useCallback } from 'react';
import { healthCheckService } from '../services/health-check';

export const useHealthCheck = (autoRefresh = true, refreshInterval = 30000) => {
  const [healthStatus, setHealthStatus] = useState({
    backend: { status: 'checking', timestamp: null },
    services: {},
    isLoading: true,
    lastChecked: null
  });

  const performHealthCheck = useCallback(async () => {
    setHealthStatus(prev => ({ ...prev, isLoading: true }));

    try {
      console.log('🔄 Performing health check...');
      
      // Chỉ kiểm tra backend health và critical services
      const [backendResult, criticalServicesResult] = await Promise.allSettled([
        healthCheckService.checkBackendHealth(),
        healthCheckService.checkCriticalServices()
      ]);

      // Xử lý kết quả backend
      const backendHealth = backendResult.status === 'fulfilled' 
        ? backendResult.value 
        : { 
            status: 'unhealthy', 
            error: backendResult.reason?.message || 'Backend check failed',
            timestamp: new Date().toISOString()
          };

      // Xử lý kết quả critical services
      const criticalServicesHealth = criticalServicesResult.status === 'fulfilled' 
        ? criticalServicesResult.value 
        : {};

      setHealthStatus({
        backend: backendHealth,
        criticalServices: criticalServicesHealth,
        services: criticalServicesHealth, // Sử dụng critical services làm services chính
        isLoading: false,
        lastChecked: new Date().toISOString()
      });
    } catch (error) {
      console.error('Health check error:', error);
      
      setHealthStatus({
        backend: { 
          status: 'unhealthy', 
          error: error.message,
          timestamp: new Date().toISOString()
        },
        services: {},
        criticalServices: {},
        isLoading: false,
        lastChecked: new Date().toISOString()
      });
    }
  }, []);

  useEffect(() => {
    let isMounted = true;

    const initializeHealthCheck = async () => {
      if (!isMounted) return;
      await performHealthCheck();
    };

    initializeHealthCheck();

    let intervalId;
    if (autoRefresh && isMounted) {
      intervalId = setInterval(async () => {
        if (isMounted) {
          await performHealthCheck();
        }
      }, refreshInterval);
    }

    return () => {
      isMounted = false;
      if (intervalId) clearInterval(intervalId);
    };
  }, [autoRefresh, refreshInterval, performHealthCheck]);

  // Tính toán overall status
  const getOverallStatus = () => {
    const { backend, criticalServices } = healthStatus;
    
    if (backend.status === 'healthy') return 'healthy';
    if (backend.status === 'degraded') return 'degraded';
    
    // Nếu backend unhealthy, kiểm tra critical services
    if (backend.status === 'unhealthy' && criticalServices) {
      const healthyCriticalServices = Object.values(criticalServices).filter(
        service => service.status === 'healthy'
      ).length;
      
      if (healthyCriticalServices >= 2) return 'degraded';
      if (healthyCriticalServices >= 1) return 'partially_available';
    }
    
    return 'unhealthy';
  };

  const overallStatus = getOverallStatus();

  return {
    healthStatus,
    refreshHealthCheck: performHealthCheck,
    isHealthy: overallStatus === 'healthy',
    isDegraded: overallStatus === 'degraded',
    isPartiallyAvailable: overallStatus === 'partially_available',
    isUnhealthy: overallStatus === 'unhealthy',
    isChecking: healthStatus.isLoading,
    overallStatus
  };
};