import React from 'react'
import { Plus, Minus } from 'lucide-react'

const QuantitySelector = ({ 
  quantity, 
  onIncrease, 
  onDecrease, 
  min = 1, 
  max = 99,
  size = 'medium',
  disabled = false
}) => {
  const sizes = {
    small: 'w-7 h-7 text-sm',
    medium: 'w-8 h-8 text-base',
    large: 'w-10 h-10 text-lg'
  }

  const canDecrease = quantity > min && !disabled
  const canIncrease = quantity < max && !disabled

  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={canDecrease ? onDecrease : undefined}
        disabled={!canDecrease}
        className={`
          ${sizes[size]} 
          border border-gray-300 rounded-full flex items-center justify-center 
          transition-all duration-200
          ${canDecrease 
            ? 'hover:bg-gray-100 hover:border-gray-400 text-gray-700 cursor-pointer' 
            : 'text-gray-400 cursor-not-allowed'
          }
          ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
        `}
      >
        <Minus size={size === 'small' ? 12 : size === 'medium' ? 14 : 16} />
      </button>

      <span className={`
        font-semibold text-gray-900 min-w-[32px] text-center
        ${size === 'small' ? 'text-sm' : size === 'medium' ? 'text-base' : 'text-lg'}
      `}>
        {quantity}
      </span>

      <button
        type="button"
        onClick={canIncrease ? onIncrease : undefined}
        disabled={!canIncrease}
        className={`
          ${sizes[size]} 
          border border-gray-300 rounded-full flex items-center justify-center 
          transition-all duration-200
          ${canIncrease 
            ? 'hover:bg-gray-100 hover:border-gray-400 text-gray-700 cursor-pointer' 
            : 'text-gray-400 cursor-not-allowed'
          }
          ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
        `}
      >
        <Plus size={size === 'small' ? 12 : size === 'medium' ? 14 : 16} />
      </button>
    </div>
  )
}

export default QuantitySelector