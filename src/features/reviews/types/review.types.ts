import type { AuthUser } from '@/features/auth/types/user.types'

/** Review row with embedded user + product from Supabase */
export interface Review {
  id: number
  userId: string
  productId: number
  rating: number
  comment: string
  reply?: string
  user: AuthUser
}

/** Payload for create / update review */
export interface ReviewSubmit {
  id?: number
  userId: string
  rating: number
  comment: string
  productId: number
  reply?: string
}
