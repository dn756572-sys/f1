import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Home, Search, ShoppingCart, User, Package } from 'lucide-react'
import { useCart } from '../../hooks/useCart'
import { useAuth } from '../../hooks/useAuth'

const MobileBottomNav = () => {
  const location = useLocation()
  const { getCartItemsCount } = useCart()
  const { isAuthenticated } = useAuth()

  const navItems = [
    {
      path: '/',
      icon: Home,
      label: 'Trang chủ',
      exact: true
    },
    {
      path: '/menu',
      icon: Search,
      label: 'Tìm kiếm'
    },
    {
      path: '/cart',
      icon: ShoppingCart,
      label: 'Giỏ hàng',
      badge: getCartItemsCount()
    },
    {
      path: '/orders',
      icon: Package,
      label: 'Đơn hàng'
    },
    {
      path: isAuthenticated ? '/profile' : '/login',
      icon: User,
      label: 'Tài khoản'
    }
  ]

  const isActive = (path, exact = false) => {
    if (exact) {
      return location.pathname === path
    }
    return location.pathname.startsWith(path)
  }

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50">
      <div className="flex justify-around items-center">
        {navItems.map(item => {
          const IconComponent = item.icon
          const active = isActive(item.path, item.exact)
          
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex flex-col items-center py-2 px-3 flex-1 transition-colors ${
                active ? 'text-primary' : 'text-gray-600'
              }`}
            >
              <div className="relative">
                <IconComponent size={20} />
                {item.badge > 0 && (
                  <span className="absolute -top-2 -right-2 bg-primary text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {item.badge}
                  </span>
                )}
              </div>
              <span className="text-xs mt-1">{item.label}</span>
            </Link>
          )
        })}
      </div>
    </div>
  )
}

export default MobileBottomNav