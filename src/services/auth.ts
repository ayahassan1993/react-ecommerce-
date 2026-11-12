import type { AuthUser, RegisterUserPayload, SupabaseAuthResponse } from '@/models/user.model'
import type { LoginValues } from '@/pages/auth/authSchema'
import { supabaseAuthApi } from './supabase'

export async function registerUser(payload: RegisterUserPayload) {
  const response = await supabaseAuthApi.post('/signup', {
    email: payload.email,
    password: payload.password,
    data: { name: payload.name },
  })

  return response.data
}

export async function loginUser(payload: LoginValues): Promise<SupabaseAuthResponse> {
  const response = await supabaseAuthApi.post(
    '/token',
    {
      email: payload.email,
      password: payload.password,
    },
    {
      params: { grant_type: 'password' },
    },
  )

  return response.data
}

export function saveSession(data : SupabaseAuthResponse) { 
  localStorage.setItem('token', JSON.stringify(data?.access_token));
  localStorage.setItem('refreshToken', JSON.stringify(data?.refresh_token));
  localStorage.setItem('expiresAt', JSON.stringify(data?.expires_at));
  localStorage.setItem('user', JSON.stringify({ id: data?.user?.id, email: data?.user?.email, name: data?.user?.user_metadata?.name }));
}

export function logOut() { 
  localStorage.removeItem('token');
  localStorage.removeItem('refreshToken');
  localStorage.removeItem('expiresAt');
  localStorage.removeItem('user');
}

export function getToken() { 
  return localStorage.getItem('token');
}

export function getUser(): AuthUser | null {
  const raw = localStorage.getItem('user')
  if (!raw) return null

  try {
    return JSON.parse(raw) as AuthUser
  } catch {
    return null
  }
}



