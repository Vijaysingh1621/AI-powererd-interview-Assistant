import Image from 'next/image'
import { cn } from '@/lib/utils'

interface BlitzQLogoProps {
  className?: string
  width?: number
  height?: number
  showText?: boolean
  textClassName?: string
}

export function BlitzQLogo({ 
  className, 
  width = 40, 
  height = 40, 
  showText = true, 
  textClassName 
}: BlitzQLogoProps) {
  return (
    <div className={cn("flex items-center space-x-2", className)}>
      <Image
        src="/assets/blitzQ_logo.png"
        alt="BlitzQ Logo"
        width={width}
        height={height}
        className="object-contain"
        priority
      />
      {showText && (
        <span className={cn("text-2xl font-bold text-orange-600", textClassName)}>
          BlitzQ
        </span>
      )}
    </div>
  )
}