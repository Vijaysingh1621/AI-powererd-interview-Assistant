'use client'

import { useState, useEffect } from 'react'
import { useAuth } from '@/lib/supabase/auth-context'

interface Credits {
  current_credits: number
  total_credits_purchased: number
  credits_used: number
}

export function useCredits() {
  const [credits, setCredits] = useState<Credits | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const { user } = useAuth()

  const fetchCredits = async () => {
    if (!user) {
      setCredits(null)
      setLoading(false)
      return
    }

    try {
      setLoading(true)
      setError(null)
      
      const response = await fetch('/api/credits')
      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to fetch credits')
      }

      setCredits(data.credits)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error')
    } finally {
      setLoading(false)
    }
  }

  const deductCredits = async (amount: number, description?: string) => {
    try {
      const response = await fetch('/api/credits', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'deduct',
          amount,
          description
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to deduct credits')
      }

      // Refresh credits after successful deduction
      await fetchCredits()
      
      return { success: true }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to deduct credits'
      setError(errorMessage)
      return { success: false, error: errorMessage }
    }
  }

  const addCredits = async (amount: number, description?: string) => {
    try {
      const response = await fetch('/api/credits', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'add',
          amount,
          description
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to add credits')
      }

      // Refresh credits after successful addition
      await fetchCredits()
      
      return { success: true }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to add credits'
      setError(errorMessage)
      return { success: false, error: errorMessage }
    }
  }

  useEffect(() => {
    fetchCredits()
  }, [user])

  return {
    credits,
    loading,
    error,
    fetchCredits,
    deductCredits,
    addCredits,
    hasCredits: credits ? credits.current_credits > 0 : false,
  }
}