'use client'
import { cn } from '../../lib/utils'

interface ModernLoaderProps {
  text?: string
  className?: string
}

export const ModernLoader = ({
  text = 'Aguarde un momento...',
  className,
}: ModernLoaderProps) => {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center space-y-8 min-h-[400px] w-full',
        className,
      )}
    >
      <div className="relative flex items-center justify-center w-24 h-24">
        <div className="absolute inset-0 bg-blue-500/10 rounded-[2rem] animate-[ping_2s_infinite] scale-150 blur-xl" />

        <div className="absolute inset-0 border-2 border-blue-600/30 rounded-[1.5rem] animate-[spin_3s_linear_infinite] rotate-45" />

        <div className="absolute inset-4 border-4 border-blue-500 rounded-2xl animate-[spin_2s_ease-in-out_infinite] reverse" />

        <div className="relative w-4 h-4 bg-blue-600 rounded-full shadow-[0_0_20px_rgba(37,99,235,0.8)]">
          <div className="absolute inset-0 bg-blue-400 rounded-full animate-ping opacity-75" />
        </div>
        <div
          className="absolute top-0 left-0 w-2 h-2 bg-blue-300 rounded-full animate-bounce"
          style={{ animationDelay: '0.2s' }}
        />
        <div
          className="absolute bottom-0 right-0 w-2 h-2 bg-blue-800 rounded-full animate-bounce"
          style={{ animationDelay: '0.5s' }}
        />
      </div>

      <div className="flex flex-col items-center space-y-1">
        <span className="text-sm font-black uppercase tracking-[0.3em] bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent animate-pulse">
          {text}
        </span>
        <div className="h-[2px] w-12 bg-blue-600/20 rounded-full overflow-hidden">
          <div className="h-full bg-blue-600 w-1/2 animate-[loading-bar_1.5s_infinite_ease-in-out]" />
        </div>
      </div>

      <style jsx>{`
        @keyframes loading-bar {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(200%);
          }
        }
      `}</style>
    </div>
  )
}
