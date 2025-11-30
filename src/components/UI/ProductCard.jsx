import React from 'react'
import { Link } from 'react-router-dom'
import { Star, Plus, Minus } from 'lucide-react'
import { useCart } from '../../hooks/useCart'
import Button from './Button'
import toast from 'react-hot-toast'

const ProductCard = ({ product, showActions = true, className = '' }) => {
  const { items, addItem, updateQuantity, removeItem } = useCart()
  
  const cartItem = items.find(item => item.id === product.id)
  const quantity = cartItem ? cartItem.quantity : 0

  const handleAddToCart = () => {
    addItem(product)
    toast.success(`Đã thêm ${product.name} vào giỏ hàng!`)
  }

  const handleIncrease = () => {
    updateQuantity(product.id, quantity + 1)
  }

  const handleDecrease = () => {
    if (quantity === 1) {
      removeItem(product.id)
      toast.success(`Đã xóa ${product.name} khỏi giỏ hàng`)
    } else {
      updateQuantity(product.id, quantity - 1)
    }
  }

  return (
    <div className={`card group hover:shadow-lg transition-all duration-300 ${className}`}>
      {/* Product Image */}
      <Link to={`/product/${product.id}`} className="block relative overflow-hidden rounded-lg mb-4">
        <img 
          src={product.imageUrl} 
          alt={product.name}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1">
          {product.isNew && (
            <span className="bg-green-500 text-white px-2 py-1 rounded text-xs font-medium">
              Mới
            </span>
          )}
          {product.isFeatured && (
            <span className="bg-primary text-white px-2 py-1 rounded text-xs font-medium">
              Nổi bật
            </span>
          )}
          {!product.isAvailable && (
            <span className="bg-red-500 text-white px-2 py-1 rounded text-xs font-medium">
              Hết hàng
            </span>
          )}
        </div>

        {/* Quick View Overlay */}
        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
          <span className="text-white font-semibold text-sm bg-black bg-opacity-50 px-3 py-2 rounded-lg">
            Xem nhanh
          </span>
        </div>
      </Link>

      {/* Product Info */}
      <div className="flex-1">
        <Link to={`/product/${product.id}`}>
          <h3 className="font-bold text-lg mb-2 line-clamp-1 group-hover:text-primary transition-colors">
            {product.name}
          </h3>
        </Link>
        
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">
          {product.description}
        </p>

        {/* Rating */}
        {product.rating && (
          <div className="flex items-center gap-1 mb-3">
            <div className="flex">
              {[1, 2, 3, 4, 5].map(star => (
                <Star 
                  key={star}
                  size={14}
                  className={star <= product.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}
                />
              ))}
            </div>
            <span className="text-xs text-gray-600">
              ({product.reviewCount || 0})
            </span>
          </div>
        )}

        {/* Price and Actions */}
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xl font-bold text-primary">
              {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(product.price)}
            </p>
            {product.originalPrice && product.originalPrice > product.price && (
              <p className="text-sm text-gray-500 line-through">
                {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(product.originalPrice)}
              </p>
            )}
          </div>

          {showActions && (
            <div>
              {quantity > 0 ? (
                <div className="flex items-center gap-2 bg-primary rounded-full px-3 py-1">
                  <button
                    onClick={handleDecrease}
                    className="text-white hover:bg-white hover:bg-opacity-20 rounded-full w-6 h-6 flex items-center justify-center transition-colors"
                  >
                    <Minus size={14} />
                  </button>
                  <span className="text-white font-semibold text-sm min-w-[20px] text-center">
                    {quantity}
                  </span>
                  <button
                    onClick={handleIncrease}
                    className="text-white hover:bg-white hover:bg-opacity-20 rounded-full w-6 h-6 flex items-center justify-center transition-colors"
                  >
                    <Plus size={14} />
                  </button>
                </div>
              ) : (
                <Button
                  onClick={handleAddToCart}
                  size="small"
                  disabled={!product.isAvailable}
                  className="rounded-full"
                >
                  <Plus size={16} />
                </Button>
              )}
            </div>
          )}
        </div>

        {/* Additional Info */}
        <div className="mt-3 pt-3 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
          {product.preparationTime && (
            <span>⏱️ {product.preparationTime} phút</span>
          )}
          {product.calories && (
            <span>🔥 {product.calories} cal</span>
          )}
        </div>
      </div>
    </div>
  )
}

export default ProductCard