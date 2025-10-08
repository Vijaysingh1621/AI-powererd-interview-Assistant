'use client'

import { BlitzQLogo } from './BlitzQLogo'
import { cn } from '@/lib/utils'

interface BlitzQLoaderProps {
  className?: string
  size?: 'sm' | 'md' | 'lg'
  message?: string
}

export function BlitzQLoader({ 
  className, 
  size = 'md', 
  message = 'Loading...' 
}: BlitzQLoaderProps) {
  const sizeConfig = {
    sm: { logo: 32, container: 'w-20 h-20' },
    md: { logo: 48, container: 'w-28 h-28' },
    lg: { logo: 64, container: 'w-36 h-36' }
  }

  const config = sizeConfig[size]

  return (
    <div className={cn("flex flex-col items-center justify-center space-y-4", className)}>
      {/* Animated Logo Container */}
      <div className="relative">
        {/* Pulsing Background Circles */}
        <div className={cn(
          "absolute inset-0 rounded-full animate-ping",
          "bg-gradient-to-r from-orange-400/30 to-orange-600/30",
          config.container
        )} />
        <div className={cn(
          "absolute inset-0 rounded-full animate-pulse",
          "bg-gradient-to-r from-orange-300/20 to-orange-500/20",
          config.container
        )} 
        style={{
          animationDelay: '0.5s',
          animationDuration: '2s'
        }} />
        <div className={cn(
          "absolute inset-0 rounded-full animate-ping",
          "bg-gradient-to-r from-orange-200/10 to-orange-400/10",
          config.container
        )} 
        style={{
          animationDelay: '1s',
          animationDuration: '3s'
        }} />
        
        {/* Logo with breathing animation */}
        <div className={cn(
          "relative flex items-center justify-center animate-pulse",
          "bg-white/90 backdrop-blur-sm rounded-full border-2 border-orange-200",
          config.container
        )}
        style={{
          animationDuration: '2s'
        }}>
          <BlitzQLogo 
            width={config.logo} 
            height={config.logo} 
            showText={false}
            className="animate-bounce"
          />
        </div>

        {/* Rotating Ring */}
        <div className={cn(
          "absolute inset-0 rounded-full border-2 border-transparent",
          "border-t-orange-500 border-r-orange-400 animate-spin",
          config.container
        )} />
      </div>

      {/* Loading Message */}
      {message && (
        <div className="text-center">
          <p className="text-gray-600 font-medium animate-pulse">
            {message}
          </p>
          <div className="flex items-center justify-center space-x-1 mt-2">
            <div className="w-2 h-2 bg-orange-500 rounded-full animate-bounce" 
                 style={{ animationDelay: '0ms' }} />
            <div className="w-2 h-2 bg-orange-500 rounded-full animate-bounce" 
                 style={{ animationDelay: '150ms' }} />
            <div className="w-2 h-2 bg-orange-500 rounded-full animate-bounce" 
                 style={{ animationDelay: '300ms' }} />
          </div>
        </div>
      )}
    </div>
  )
}

// Full-screen loader variant
export function BlitzQFullScreenLoader({ 
  message = 'Loading your dashboard...',
  className 
}: { 
  message?: string
  className?: string 
}) {
  return (
    <div className={cn(
      "min-h-screen flex items-center justify-center bg-gradient-to-br",
      "from-orange-50 via-white to-orange-50",
      className
    )}>
      <BlitzQLoader size="lg" message={message} />
    </div>
  )
}