export type AuthUser = {
  id: string
  email: string
  name?: string
}

export type AuthSession = {
  accessToken: string
  refreshToken: string
  expiresAt: number
  user: AuthUser
}

export type RegisterUserPayload = {
  name: string
  email: string
  password: string
}

export type LoginUserPayload = {
  email: string
  password: string
}

/** Raw shape returned by Supabase Auth /token and /signup */
export type SupabaseAuthResponse = {
  access_token: string
  refresh_token: string
  expires_in: number
  expires_at?: number
  token_type: string
  user: {
    id: string
    email?: string
    user_metadata?: {
      name?: string
      role?: string
    }
  }
}
