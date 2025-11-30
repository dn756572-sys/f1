import React from 'react'

const Loading = ({ size = 'medium', text = 'Đang tải...' }) => {
  const sizes = {
    small: 'w-6 h-6',
    medium: 'w-8 h-8',
    large: 'w-12 h-12'
  }

  return (
    <div className="flex flex-col items-center justify-center p-8">
      <div className={`${sizes[size]} border-4 border-primary border-t-transparent rounded-full animate-spin mb-4`}></div>
      {text && <p className="text-gray-600">{text}</p>}
    </div>
  )
}

export default Loading