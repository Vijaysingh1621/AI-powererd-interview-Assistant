"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"

interface OptimizedImageProps {
  src: string
  alt: string
  className?: string
  width?: string
  height?: string
}

export const OptimizedImage = ({ 
  src, 
  alt, 
  className, 
  width = "auto", 
  height = "auto" 
}: OptimizedImageProps) => {
  const [isLoaded, setIsLoaded] = useState(false)
  const [hasError, setHasError] = useState(false)

  const handleLoad = () => {
    setIsLoaded(true)
  }

  const handleError = () => {
    setHasError(true)
    setIsLoaded(true)
  }

  if (hasError) {
    return (
      <div className={cn("flex items-center justify-center bg-muted rounded", className)}>
        <span className="text-xs text-muted-foreground">Image unavailable</span>
      </div>
    )
  }

  return (
    <div className="relative">
      {!isLoaded && (
        <div className={cn("absolute inset-0 animate-pulse bg-muted rounded", className)} />
      )}
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
        className={cn(
          "transition-opacity duration-300",
          isLoaded ? "opacity-100" : "opacity-0",
          className
        )}
        onLoad={handleLoad}
        onError={handleError}
      />
    </div>
  )
}