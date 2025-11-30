// src/services/health-check.js
class HealthCheckService {
  constructor() {
    this.endpoints = {
      // SỬA: Sử dụng API Gateway cho tất cả requests
      gateway: import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000',
      
      // SỬA: Direct service endpoints với đúng port
      direct: {
        gateway: 'http://localhost:4000/health',
        user: 'http://localhost:3002/health',
        catalog: 'http://localhost:3003/health',
        order: 'http://localhost:3004/health',
        payment: 'http://localhost:3005/health',
        notification: 'http://localhost:3006/health',
        'service-discovery': 'http://localhost:8701/health'
      }
    };
    this.timeout = 8000; // 8 seconds timeout
  }

  async checkBackendHealth() {
    try {
      console.log('🏥 Checking backend health via API Gateway...');
      
      const response = await fetch(`${this.endpoints.direct.gateway}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json'
        },
        signal: AbortSignal.timeout(this.timeout)
      });
      
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      
      const data = await response.json();
      
      return {
        status: 'healthy',
        timestamp: new Date().toISOString(),
        details: data,
        via: 'gateway'
      };
    } catch (error) {
      console.warn(`⚠️ API Gateway health check failed: ${error.message}`);
      
      // Fallback: Thử kiểm tra service discovery
      return await this.fallbackBackendHealthCheck();
    }
  }

  async fallbackBackendHealthCheck() {
    try {
      console.log('🔄 Trying fallback health check...');
      
      // Kiểm tra service discovery và user service
      const [discoveryHealth, userHealth] = await Promise.allSettled([
        this.checkServiceHealthDirect('service-discovery'),
        this.checkServiceHealthDirect('user')
      ]);

      const healthyServices = [discoveryHealth, userHealth].filter(
        result => result.status === 'fulfilled' && result.value.status === 'healthy'
      ).length;

      if (healthyServices >= 1) {
        return {
          status: 'degraded',
          timestamp: new Date().toISOString(),
          details: {
            message: 'Backend partially available',
            healthyServices,
            gateway: 'unavailable'
          }
        };
      }

      throw new Error('All backend services are unavailable');
    } catch (error) {
      return {
        status: 'unhealthy',
        timestamp: new Date().toISOString(),
        error: error.message,
        details: null
      };
    }
  }

  async checkServiceHealthDirect(serviceName) {
    try {
      const directEndpoint = this.endpoints.direct[serviceName];
      if (!directEndpoint) {
        throw new Error(`No direct endpoint configured for ${serviceName}`);
      }

      console.log(`🔍 Checking ${serviceName} health directly...`);
      
      const response = await fetch(directEndpoint, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json'
        },
        signal: AbortSignal.timeout(this.timeout)
      });
      
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      
      let data;
      try {
        data = await response.json();
      } catch {
        data = { message: 'Service responded but with non-JSON response' };
      }
      
      return {
        service: serviceName,
        status: 'healthy',
        timestamp: new Date().toISOString(),
        details: data,
        via: 'direct'
      };
    } catch (error) {
      console.warn(`❌ ${serviceName} health check failed: ${error.message}`);
      
      let errorMessage = error.message;
      if (error.name === 'TimeoutError' || error.message.includes('timeout')) {
        errorMessage = 'Request timeout - service may be starting up';
      } else if (error.message.includes('Failed to fetch') || error.message.includes('ERR_CONNECTION_REFUSED')) {
        errorMessage = 'Service not running or connection refused';
      }
      
      return {
        service: serviceName,
        status: 'unhealthy',
        timestamp: new Date().toISOString(),
        error: errorMessage,
        details: null,
        via: 'direct'
      };
    }
  }

  async checkCriticalServices() {
    const criticalServices = ['gateway', 'user', 'service-discovery'];
    
    const results = {};
    
    for (const service of criticalServices) {
      try {
        results[service] = await this.checkServiceHealthDirect(service);
      } catch (error) {
        results[service] = {
          service: service,
          status: 'unhealthy',
          timestamp: new Date().toISOString(),
          error: error.message,
          details: null
        };
      }
    }
    
    return results;
  }

  async checkAllServices() {
    const services = ['gateway', 'service-discovery', 'user', 'catalog', 'order', 'payment', 'notification'];
    
    const results = {};
    
    // Check services sequentially to avoid overwhelming
    for (const service of services) {
      try {
        results[service] = await this.checkServiceHealthDirect(service);
        // Small delay between checks
        await new Promise(resolve => setTimeout(resolve, 100));
      } catch (error) {
        results[service] = {
          service: service,
          status: 'unhealthy',
          timestamp: new Date().toISOString(),
          error: error.message,
          details: null
        };
      }
    }
    
    return results;
  }
}

export const healthCheckService = new HealthCheckService();