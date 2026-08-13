import { User } from '@supabase/supabase-js'

export const canViewUsers = (user: any | null) => {
  return user?.role === 'ADMIN'
}

export const canDeleteComment = (user: any | null, comment: any) => {
  if (!user) return false
  return user.id === comment.user_id || user.role === 'ADMIN'
}
