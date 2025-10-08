'use client'

import { BlitzQFullScreenLoader } from '@/components/ui/BlitzQLoader'
import { useAuth } from '@/lib/supabase/auth-context'

interface AuthLoadingWrapperProps {
  children: React.ReactNode
  loadingMessage?: string
}

export function AuthLoadingWrapper({ 
  children, 
  loadingMessage = "Initializing BlitzQ..." 
}: AuthLoadingWrapperProps) {
  const { loading } = useAuth()

  if (loading) {
    return <BlitzQFullScreenLoader message={loadingMessage} />
  }

  return <>{children}</>
}