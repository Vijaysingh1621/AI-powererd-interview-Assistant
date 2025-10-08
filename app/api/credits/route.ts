import { createServerSupabaseClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  try {
    const supabase = createServerSupabaseClient()
    
    // Get the authenticated user
    const { data: { user }, error: authError } = await supabase.auth.getUser()
    
    if (authError || !user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    // Get user credits
    const { data: credits, error: creditsError } = await supabase
      .from('credits')
      .select('*')
      .eq('user_id', user.id)
      .single()

    if (creditsError && creditsError.code !== 'PGRST116') {
      return NextResponse.json(
        { error: 'Failed to fetch credits' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      credits: credits || {
        current_credits: 0,
        total_credits_purchased: 0,
        credits_used: 0
      }
    })
  } catch (error) {
    console.error('Error in credits API:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const { action, amount, description } = await request.json()
    const supabase = createServerSupabaseClient()
    
    // Get the authenticated user
    const { data: { user }, error: authError } = await supabase.auth.getUser()
    
    if (authError || !user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    if (action === 'deduct') {
      // Use the stored procedure to deduct credits
      const { data, error } = await supabase.rpc('deduct_credits', {
        p_user_id: user.id,
        p_credits: amount,
        p_description: description || 'Credit deduction'
      })

      if (error || !data) {
        return NextResponse.json(
          { error: 'Insufficient credits or failed to deduct credits' },
          { status: 400 }
        )
      }

      return NextResponse.json({ success: true, message: 'Credits deducted successfully' })
    } else if (action === 'add') {
      // Use the stored procedure to add credits
      const { data, error } = await supabase.rpc('add_credits', {
        p_user_id: user.id,
        p_credits: amount,
        p_description: description || 'Credit addition'
      })

      if (error || !data) {
        return NextResponse.json(
          { error: 'Failed to add credits' },
          { status: 400 }
        )
      }

      return NextResponse.json({ success: true, message: 'Credits added successfully' })
    } else {
      return NextResponse.json(
        { error: 'Invalid action' },
        { status: 400 }
      )
    }
  } catch (error) {
    console.error('Error in credits API:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}