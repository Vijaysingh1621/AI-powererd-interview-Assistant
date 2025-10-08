export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  public: {
    Tables: {
      users: {
        Row: {
          id: string
          email: string
          created_at: string
          updated_at: string
          last_sign_in: string | null
        }
        Insert: {
          id: string
          email: string
          created_at?: string
          updated_at?: string
          last_sign_in?: string | null
        }
        Update: {
          id?: string
          email?: string
          created_at?: string
          updated_at?: string
          last_sign_in?: string | null
        }
      }
      profiles: {
        Row: {
          id: string
          user_id: string
          name: string | null
          avatar_url: string | null
          role: string | null
          experience_level: string | null
          bio: string | null
          skills: string[] | null
          linkedin_url: string | null
          github_url: string | null
          website_url: string | null
          is_onboarding_complete: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          name?: string | null
          avatar_url?: string | null
          role?: string | null
          experience_level?: string | null
          bio?: string | null
          skills?: string[] | null
          linkedin_url?: string | null
          github_url?: string | null
          website_url?: string | null
          is_onboarding_complete?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          name?: string | null
          avatar_url?: string | null
          role?: string | null
          experience_level?: string | null
          bio?: string | null
          skills?: string[] | null
          linkedin_url?: string | null
          github_url?: string | null
          website_url?: string | null
          is_onboarding_complete?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      interviews: {
        Row: {
          id: string
          user_id: string
          title: string
          type: string
          status: string
          duration: number | null
          transcript: Json | null
          analysis: Json | null
          score: number | null
          feedback: Json | null
          scheduled_at: string | null
          started_at: string | null
          completed_at: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          title: string
          type?: string
          status?: string
          duration?: number | null
          transcript?: Json | null
          analysis?: Json | null
          score?: number | null
          feedback?: Json | null
          scheduled_at?: string | null
          started_at?: string | null
          completed_at?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          title?: string
          type?: string
          status?: string
          duration?: number | null
          transcript?: Json | null
          analysis?: Json | null
          score?: number | null
          feedback?: Json | null
          scheduled_at?: string | null
          started_at?: string | null
          completed_at?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      credits: {
        Row: {
          id: string
          user_id: string
          current_credits: number
          total_credits_purchased: number
          credits_used: number
          last_credit_update: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          current_credits?: number
          total_credits_purchased?: number
          credits_used?: number
          last_credit_update?: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          current_credits?: number
          total_credits_purchased?: number
          credits_used?: number
          last_credit_update?: string
          created_at?: string
          updated_at?: string
        }
      }
      pricing_plans: {
        Row: {
          id: string
          name: string
          price: number
          credits: number
          features: Json
          is_popular: boolean
          stripe_price_id: string | null
          is_active: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          price: number
          credits: number
          features?: Json
          is_popular?: boolean
          stripe_price_id?: string | null
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          price?: number
          credits?: number
          features?: Json
          is_popular?: boolean
          stripe_price_id?: string | null
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      subscriptions: {
        Row: {
          id: string
          user_id: string
          plan_id: string
          stripe_subscription_id: string | null
          status: string
          current_period_start: string
          current_period_end: string
          cancel_at_period_end: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          plan_id: string
          stripe_subscription_id?: string | null
          status?: string
          current_period_start?: string
          current_period_end?: string
          cancel_at_period_end?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          plan_id?: string
          stripe_subscription_id?: string | null
          status?: string
          current_period_start?: string
          current_period_end?: string
          cancel_at_period_end?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      credit_transactions: {
        Row: {
          id: string
          user_id: string
          transaction_type: string
          credits: number
          description: string | null
          interview_id: string | null
          stripe_payment_intent_id: string | null
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          transaction_type: string
          credits: number
          description?: string | null
          interview_id?: string | null
          stripe_payment_intent_id?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          transaction_type?: string
          credits?: number
          description?: string | null
          interview_id?: string | null
          stripe_payment_intent_id?: string | null
          created_at?: string
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      deduct_credits: {
        Args: {
          p_user_id: string
          p_credits: number
          p_description?: string
        }
        Returns: boolean
      }
      add_credits: {
        Args: {
          p_user_id: string
          p_credits: number
          p_description?: string
        }
        Returns: boolean
      }
      get_user_credits: {
        Args: {
          p_user_id: string
        }
        Returns: number
      }
    }
    Enums: {
      [_ in never]: never
    }
  }
}