import React from 'react'
import { CheckCircle, XCircle, AlertTriangle, Info } from 'lucide-react'

const Notification = ({ type = 'info', title, message, onClose }) => {
  const icons = {
    success: <CheckCircle className="text-green-500" size={24} />,
    error: <XCircle className="text-red-500" size={24} />,
    warning: <AlertTriangle className="text-yellow-500" size={24} />,
    info: <Info className="text-blue-500" size={24} />
  }

  const backgrounds = {
    success: 'bg-green-50 border-green-200',
    error: 'bg-red-50 border-red-200',
    warning: 'bg-yellow-50 border-yellow-200',
    info: 'bg-blue-50 border-blue-200'
  }

  return (
    <div className={`border rounded-lg p-4 ${backgrounds[type]} animate-in slide-in-from-right-full duration-500`}>
      <div className="flex items-start gap-3">
        {icons[type]}
        <div className="flex-1">
          {title && <h3 className="font-semibold text-gray-900">{title}</h3>}
          <p className="text-gray-700 text-sm mt-1">{message}</p>
        </div>
        {onClose && (
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <XCircle size={20} />
          </button>
        )}
      </div>
    </div>
  )
}

export default Notification