"use client"

import { useState, useEffect } from "react"
import { preloadCriticalResources, measurePerformance } from "./performance"

interface LoadingScreenProps {
  children: React.ReactNode
}

export const LoadingScreen = ({ children }: LoadingScreenProps) => {
  const [isLoading, setIsLoading] = useState(true)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const loadResources = async () => {
      const perf = measurePerformance('Initial page load')
      
      try {
        await preloadCriticalResources()
        
        // Small delay to ensure smooth transition
        await new Promise(resolve => setTimeout(resolve, 100))
        
        setIsLoading(false)
        
        // Fade in content
        requestAnimationFrame(() => {
          setIsVisible(true)
          perf.end()
        })
      } catch (error) {
        console.error("Error preloading resources:", error)
        setIsLoading(false)
        setIsVisible(true)
        perf.end()
      }
    }

    loadResources()
  }, [])

  if (isLoading) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-background">
        <div className="flex flex-col items-center space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
          <p className="text-sm text-muted-foreground">Loading...</p>
        </div>
      </div>
    )
  }

  return (
    <div
      className={`transition-opacity duration-500 ${
        isVisible ? "opacity-100" : "opacity-0"
      }`}
    >
      {children}
    </div>
  )
}