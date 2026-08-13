'use client'

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { createClient, isSupabaseConfigured } from '@/utils/supabase/client'
import type { User } from '@supabase/supabase-js'
import { z } from 'zod'

interface AuthContextType {
  user: User | null
  loading: boolean
  signIn: (email: string, password: string) => Promise<{ error: Error | null }>
  signUp: (email: string, password: string, metadata?: any) => Promise<{ error: Error | null }>
  signOut: () => Promise<void>
  logout: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  // Degrade gracefully when the per-session Supabase env wasn't injected:
  // a static site without a database must render, not crash in the root
  // provider. useAuth() then reports user=null and sign-in/up return a
  // descriptive error. Mirrors the guard in utils/supabase/middleware.ts.
  const supabase = isSupabaseConfigured() ? createClient() : null

  useEffect(() => {
    if (!supabase) {
      setLoading(false)
      return
    }

    // Get initial session
    supabase.auth.getUser().then(({ data: { user } }) => {
      setUser(user)
      setLoading(false)
    })

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setUser(session?.user ?? null)
        setLoading(false)
      }
    )

    return () => subscription.unsubscribe()
  }, [])

  const notConfigured = () =>
    new Error('Authentication is not available: this app was generated without a database/auth backend (Supabase env not configured).')

  const signIn = async (email: string, password: string) => {
    if (!supabase) return { error: notConfigured() }
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    return { error }
  }

  const signUp = async (email: string, password: string, metadata?: any) => {
    if (!supabase) return { error: notConfigured() }
    const { error } = await supabase.auth.signUp({ 
      email, 
      password,
      options: {
        data: metadata
      }
    })
    return { error }
  }

  const signOut = async () => {
    if (!supabase) return
    await supabase.auth.signOut()
    setUser(null)
  }

  const logout = signOut;

  return (
    <AuthContext.Provider value={{ user, loading, signIn, signUp, signOut, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used within AuthProvider')
  return context
}

// Compatibility layer for existing components
export const useUser = () => {
  const { user, loading } = useAuth()
  
  const mappedUser = user ? {
    id: user.id,
    email: user.email || '',
    firstName: user.user_metadata?.firstName || '',
    lastName: user.user_metadata?.lastName || '',
    role: user.user_metadata?.role || 'USER',
    bio: user.user_metadata?.bio || null,
  } : null;

  return { data: mappedUser, isLoading: loading, refetch: async () => {} }
}

export const useLogout = ({ onSuccess }: { onSuccess?: () => void } = {}) => {
  const { signOut } = useAuth()
  return {
    mutate: async () => {
      await signOut()
      onSuccess?.()
    },
    isPending: false,
  }
}

// Existing schemas for form validation
export const loginInputSchema = z.object({
  email: z.string().min(1, 'Required').email('Invalid email'),
  password: z.string().min(5, 'Required'),
});

export type LoginInput = z.infer<typeof loginInputSchema>;

export const registerInputSchema = z.object({
  email: z.string().min(1, 'Required').email('Invalid email'),
  firstName: z.string().min(1, 'Required'),
  lastName: z.string().min(1, 'Required'),
  password: z.string().min(5, 'Required'),
});

export type RegisterInput = z.infer<typeof registerInputSchema>;

// Empty query options for layout compatibility
export const getUserQueryOptions = () => ({
  queryKey: ['user'],
  queryFn: () => null,
});