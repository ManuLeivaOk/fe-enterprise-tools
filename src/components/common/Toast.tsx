'use client'

import React, { useEffect, useState } from 'react'
import { CheckCircle2, AlertTriangle, XCircle, Info, X } from 'lucide-react'
import { cn } from '../../lib/utils'

type ToastType = 'success' | 'error' | 'warn' | 'info'

interface ToastProps {
  message: string
  type: ToastType
  onClose: () => void
  duration?: number
}

const toastStyles: Record<ToastType, string> = {
  success:
    'bg-white border-emerald-100 text-emerald-900 shadow-xl shadow-emerald-500/10',
  error: 'bg-white border-red-100 text-red-900 shadow-xl shadow-red-500/10',
  warn: 'bg-white border-amber-100 text-amber-900 shadow-xl shadow-amber-500/10',
  info: 'bg-white border-blue-100 text-blue-900 shadow-xl shadow-blue-500/10',
}

const icons: Record<ToastType, React.ReactNode> = {
  success: <CheckCircle2 className="text-emerald-500" size={20} />,
  error: <XCircle className="text-red-500" size={20} />,
  warn: <AlertTriangle className="text-amber-500" size={20} />,
  info: <Info className="text-blue-500" size={20} />,
}

export const Toast = ({
  message,
  type,
  onClose,
  duration = 4000,
}: ToastProps) => {
  const [active, setActive] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setActive(true), 50)

    const closeTimer = setTimeout(() => {
      setActive(false)
      setTimeout(onClose, 500)
    }, duration)

    return () => {
      clearTimeout(timer)
      clearTimeout(closeTimer)
    }
  }, [onClose, duration])

  const handleManualClose = () => {
    setActive(false)
    setTimeout(onClose, 500)
  }

  return (
    <div
      className={cn(
        'fixed bottom-8 right-8 z-[100] flex items-center gap-4 px-6 py-4 rounded-[1.5rem] border-2 transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)]',
        active
          ? 'opacity-100 translate-x-0'
          : 'opacity-0 translate-x-20 pointer-events-none',
        toastStyles[type],
      )}
    >
      <div className="flex-shrink-0">{icons[type]}</div>

      <div className="flex flex-col">
        <p className="text-[10px] font-black tracking-widest uppercase opacity-30 mb-0.5">
          {type}
        </p>
        <p className="text-sm font-bold text-slate-700">{message}</p>
      </div>

      <button
        onClick={handleManualClose}
        className="p-1.5 hover:bg-slate-100 rounded-xl transition-colors ml-4 text-slate-400"
      >
        <X size={18} />
      </button>

      <div className="absolute bottom-0 px-3 left-0 h-1 w-full bg-slate-100/50 rounded-b-[1.5rem] overflow-hidden">
        <div
          className={cn(
            'h-full transition-all linear duration-[4000ms] rounded-full opacity-80',
            active ? 'w-0' : 'w-full',
            type === 'success' ? 'bg-emerald-500' : 'bg-red-500',
          )}
          style={{ transitionDuration: `${duration}ms` }}
        />
      </div>
    </div>
  )
}
