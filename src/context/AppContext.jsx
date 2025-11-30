import React, { createContext, useContext, useState, useEffect, useCallback } from 'react'

// Định nghĩa các types cho notification
const NOTIFICATION_TYPES = {
  SUCCESS: 'success',
  ERROR: 'error', 
  WARNING: 'warning',
  INFO: 'info',
  LOADING: 'loading'
}

const NOTIFICATION_POSITIONS = {
  TOP_LEFT: 'top-left',
  TOP_RIGHT: 'top-right',
  TOP_CENTER: 'top-center',
  BOTTOM_LEFT: 'bottom-left',
  BOTTOM_RIGHT: 'bottom-right',
  BOTTOM_CENTER: 'bottom-center'
}

const THEME_MODES = {
  LIGHT: 'light',
  DARK: 'dark',
  AUTO: 'auto'
}

// Default configuration
const DEFAULT_CONFIG = {
  notification: {
    duration: 5000,
    maxVisible: 5,
    position: NOTIFICATION_POSITIONS.TOP_RIGHT
  },
  theme: {
    default: THEME_MODES.LIGHT,
    storageKey: 'app-theme',
    enableSystem: true
  }
}

const AppContext = createContext()

export const useApp = () => {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}

export const AppProvider = ({ children, config = DEFAULT_CONFIG }) => {
  // State management
  const [theme, setTheme] = useState(THEME_MODES.LIGHT)
  const [systemTheme, setSystemTheme] = useState(null)
  const [notifications, setNotifications] = useState([])
  const [loading, setLoading] = useState(false)
  const [loadingStack, setLoadingStack] = useState(0) // Stack để quản lý multiple loadings
  const [appConfig] = useState({ ...DEFAULT_CONFIG, ...config })

  // ===== THEME MANAGEMENT =====
  
  // Detect system theme
  useEffect(() => {
    if (!appConfig.theme.enableSystem) return

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
    const handleSystemThemeChange = (e) => {
      setSystemTheme(e.matches ? THEME_MODES.DARK : THEME_MODES.LIGHT)
      if (theme === THEME_MODES.AUTO) {
        applyTheme(e.matches ? THEME_MODES.DARK : THEME_MODES.LIGHT)
      }
    }

    // Set initial system theme
    setSystemTheme(mediaQuery.matches ? THEME_MODES.DARK : THEME_MODES.LIGHT)
    mediaQuery.addEventListener('change', handleSystemThemeChange)

    return () => mediaQuery.removeEventListener('change', handleSystemThemeChange)
  }, [theme, appConfig.theme.enableSystem])

  // Apply theme to document
  const applyTheme = useCallback((themeToApply) => {
    const root = document.documentElement
    root.setAttribute('data-theme', themeToApply)
    
    // Update meta theme-color for mobile browsers
    const metaThemeColor = document.querySelector('meta[name="theme-color"]')
    if (metaThemeColor) {
      const themeColor = themeToApply === THEME_MODES.DARK ? '#1a1a1a' : '#ffffff'
      metaThemeColor.setAttribute('content', themeColor)
    }
  }, [])

  // Load and initialize theme
  useEffect(() => {
    const savedTheme = localStorage.getItem(appConfig.theme.storageKey) || appConfig.theme.default
    
    if (savedTheme === THEME_MODES.AUTO && systemTheme) {
      setTheme(THEME_MODES.AUTO)
      applyTheme(systemTheme)
    } else {
      setTheme(savedTheme)
      applyTheme(savedTheme)
    }
  }, [systemTheme, appConfig.theme.default, appConfig.theme.storageKey, applyTheme])

  // Theme toggle with multiple modes
  const toggleTheme = useCallback((newTheme = null) => {
    let nextTheme
    
    if (newTheme && Object.values(THEME_MODES).includes(newTheme)) {
      nextTheme = newTheme
    } else {
      // Cycle through themes
      const themes = Object.values(THEME_MODES)
      const currentIndex = themes.indexOf(theme)
      nextTheme = themes[(currentIndex + 1) % themes.length]
    }

    setTheme(nextTheme)
    localStorage.setItem(appConfig.theme.storageKey, nextTheme)

    if (nextTheme === THEME_MODES.AUTO && systemTheme) {
      applyTheme(systemTheme)
    } else {
      applyTheme(nextTheme)
    }

    // Log theme change for analytics
    console.log(`Theme changed to: ${nextTheme}`)
  }, [theme, systemTheme, appConfig.theme.storageKey, applyTheme])

  // Get current effective theme (for components to use)
  const getCurrentTheme = useCallback(() => {
    return theme === THEME_MODES.AUTO ? systemTheme : theme
  }, [theme, systemTheme])

  // ===== NOTIFICATION MANAGEMENT =====

  const addNotification = useCallback(({
    message,
    type = NOTIFICATION_TYPES.INFO,
    title = null,
    duration = appConfig.notification.duration,
    position = appConfig.notification.position,
    action = null,
    dismissible = true,
    onClose = null,
    onAction = null
  }) => {
    const id = Date.now() + Math.random().toString(36).substr(2, 9)
    
    const notification = {
      id,
      message,
      type,
      title,
      duration,
      position,
      action,
      dismissible,
      onClose,
      onAction,
      timestamp: new Date().toISOString(),
      progress: type === NOTIFICATION_TYPES.LOADING ? 0 : 100
    }

    setNotifications(prev => {
      const newNotifications = [...prev, notification]
      
      // Giới hạn số lượng notification hiển thị
      if (newNotifications.length > appConfig.notification.maxVisible) {
        return newNotifications.slice(-appConfig.notification.maxVisible)
      }
      
      return newNotifications
    })

    // Auto remove for non-loading notifications
    if (type !== NOTIFICATION_TYPES.LOADING && duration > 0) {
      setTimeout(() => {
        removeNotification(id)
      }, duration)
    }

    return id
  }, [appConfig.notification.duration, appConfig.notification.maxVisible])

  const removeNotification = useCallback((id) => {
    setNotifications(prev => {
      const notification = prev.find(n => n.id === id)
      if (notification) {
        // Gọi callback onClose nếu có
        if (notification.onClose) {
          notification.onClose()
        }
        return prev.filter(notification => notification.id !== id)
      }
      return prev
    })
  }, [])

  const updateNotification = useCallback((id, updates) => {
    setNotifications(prev => 
      prev.map(notification => 
        notification.id === id 
          ? { ...notification, ...updates, updatedAt: new Date().toISOString() }
          : notification
      )
    )
  }, [])

  const clearAllNotifications = useCallback(() => {
    // Gọi onClose cho tất cả notifications trước khi xóa
    notifications.forEach(notification => {
      if (notification.onClose) {
        notification.onClose()
      }
    })
    setNotifications([])
  }, [notifications])

  // Notification helpers
  const notificationHelpers = {
    success: (message, options = {}) => 
      addNotification({ ...options, message, type: NOTIFICATION_TYPES.SUCCESS }),
    
    error: (message, options = {}) => 
      addNotification({ ...options, message, type: NOTIFICATION_TYPES.ERROR }),
    
    warning: (message, options = {}) => 
      addNotification({ ...options, message, type: NOTIFICATION_TYPES.WARNING }),
    
    info: (message, options = {}) => 
      addNotification({ ...options, message, type: NOTIFICATION_TYPES.INFO }),
    
    loading: (message, options = {}) => 
      addNotification({ 
        ...options, 
        message, 
        type: NOTIFICATION_TYPES.LOADING,
        duration: 0, // Loading notifications don't auto-dismiss
        dismissible: false
      })
  }

  // ===== LOADING MANAGEMENT =====

  const showLoading = useCallback((message = null) => {
    setLoadingStack(prev => {
      const newStack = prev + 1
      setLoading(true)
      
      // Hiển thị notification loading nếu có message
      if (message) {
        addNotification({
          message,
          type: NOTIFICATION_TYPES.LOADING,
          duration: 0,
          dismissible: false
        })
      }
      
      return newStack
    })
  }, [addNotification])

  const hideLoading = useCallback(() => {
    setLoadingStack(prev => {
      const newStack = Math.max(0, prev - 1)
      setLoading(newStack > 0)
      return newStack
    })
  }, [])

  const setLoadingState = useCallback((isLoading, message = null) => {
    if (isLoading) {
      showLoading(message)
    } else {
      hideLoading()
    }
  }, [showLoading, hideLoading])

  const withLoading = useCallback(async (asyncFunction, loadingMessage = null) => {
    showLoading(loadingMessage)
    try {
      const result = await asyncFunction()
      return result
    } finally {
      hideLoading()
    }
  }, [showLoading, hideLoading])

  // ===== GLOBAL ERROR HANDLING =====

  useEffect(() => {
    const handleUnhandledRejection = (event) => {
      console.error('Unhandled Promise Rejection:', event.reason)
      notificationHelpers.error(
        'Có lỗi xảy ra trong ứng dụng. Vui lòng thử lại.',
        { duration: 8000 }
      )
    }

    const handleGlobalError = (event) => {
      console.error('Global Error:', event.error)
      // Không hiển thị notification cho mọi error để tránh spam
    }

    window.addEventListener('unhandledrejection', handleUnhandledRejection)
    window.addEventListener('error', handleGlobalError)

    return () => {
      window.removeEventListener('unhandledrejection', handleUnhandledRejection)
      window.removeEventListener('error', handleGlobalError)
    }
  }, [notificationHelpers])

  // ===== CONTEXT VALUE =====

  const value = {
    // Theme
    theme,
    systemTheme,
    currentTheme: getCurrentTheme(),
    toggleTheme,
    setTheme: toggleTheme, // Alias for toggleTheme with parameter
    themeModes: THEME_MODES,
    
    // Notifications
    notifications,
    addNotification,
    removeNotification,
    updateNotification,
    clearAllNotifications,
    notification: notificationHelpers,
    notificationPositions: NOTIFICATION_POSITIONS,
    notificationTypes: NOTIFICATION_TYPES,
    
    // Loading
    loading,
    loadingStack,
    showLoading,
    hideLoading,
    setLoading: setLoadingState,
    withLoading,
    
    // App config
    config: appConfig
  }

  return (
    <AppContext.Provider value={value}>
      {children}
      
      {/* Global Loading Indicator */}
      {loading && (
        <div className="global-loading-indicator">
          <div className="loading-spinner"></div>
          <div className="loading-backdrop"></div>
        </div>
      )}
    </AppContext.Provider>
  )
}

// Export constants for external use
export { 
  NOTIFICATION_TYPES, 
  NOTIFICATION_POSITIONS, 
  THEME_MODES 
}

export default AppContext