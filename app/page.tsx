'use client'

import React, { useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import Homepage from './pages/homepage/homepage'
import { AuthModal } from '@/components/auth/AuthModal'

const Page = () => {
  const [showAuthModal, setShowAuthModal] = useState(false)
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signin')
  const searchParams = useSearchParams()

  useEffect(() => {
    const auth = searchParams.get('auth')
    const error = searchParams.get('error')
    
    if (auth === 'signin' || auth === 'signup') {
      setAuthMode(auth)
      setShowAuthModal(true)
    }
    
    if (error === 'auth_callback_error') {
      // Handle auth callback error
      console.error('Authentication callback error')
    }
  }, [searchParams])

  return (
    <div>
      <Homepage />
      
      {/* Auth Modal */}
      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        defaultTab={authMode}
      />
    </div>
  )
}

export default Page