import type { AuthUser, RegisterUserPayload, SupabaseAuthResponse } from '@/features/auth/types/user.types'
import type { LoginValues } from '@/features/auth/schema/authSchema'
import { supabaseAuthApi } from '@/lib/supabase'

export async function registerUser(payload: RegisterUserPayload) {
  const response = await supabaseAuthApi.post('/auth/v1/signup', {
    email: payload.email,
    password: payload.password,
    data: { name: payload.name, role: 'USER' },
  })

  return response.data
}

export async function loginUser(payload: LoginValues): Promise<SupabaseAuthResponse> {
  const response = await supabaseAuthApi.post(
    '/auth/v1/token',
    { ...payload },
    {
      params: { grant_type: 'password' },
    },
  )

  return response.data
}

export function saveSession(data: SupabaseAuthResponse) {
  const expiresAt =
    data.expires_at ??
    Math.floor(Date.now() / 1000) + (data.expires_in ?? 3600)

  localStorage.setItem('token', JSON.stringify(data.access_token))
  localStorage.setItem('refreshToken', JSON.stringify(data.refresh_token))
  localStorage.setItem('expiresAt', JSON.stringify(expiresAt))
  localStorage.setItem(
    'user',
    JSON.stringify({
      id: data.user?.id,
      email: data.user?.email,
      name: data.user?.user_metadata?.name,
    }),
  )
  localStorage.setItem(
    'role',
    JSON.stringify(data.user?.user_metadata?.role ?? null),
  )
}

export function logOut() {
  localStorage.removeItem('token')
  localStorage.removeItem('refreshToken')
  localStorage.removeItem('expiresAt')
  localStorage.removeItem('user')
  localStorage.removeItem('role')
}

function readJson<T>(key: string): T | null {
  const raw = localStorage.getItem(key)
  if (!raw) return null
  try {
    return JSON.parse(raw) as T
  } catch {
    return null
  }
}

export function getToken() {
  return readJson<string>('token')
}

export function getRefreshToken() {
  return readJson<string>('refreshToken')
}

export function getExpiresAt() {
  return readJson<number>('expiresAt')
}

export function getRole() {
  return readJson<string>('role')
}

export function getUser(): AuthUser | null {
  return readJson<AuthUser>('user')
}

/** Exchange refresh_token for a new access_token */
export async function refreshSession(): Promise<string> {
  const refreshToken = getRefreshToken()
  if (!refreshToken) {
    logOut()
    throw new Error('NO_REFRESH_TOKEN')
  }

  const response = await supabaseAuthApi.post<SupabaseAuthResponse>(
    '/auth/v1/token',
    { refresh_token: refreshToken },
    { params: { grant_type: 'refresh_token' } },
  )

  saveSession(response.data)
  return response.data.access_token
}

let refreshInFlight: Promise<string> | null = null

/** Return a non-expired access token, refreshing when needed */
export async function getValidToken(): Promise<string | null> {
  const token = getToken()
  if (!token) return null

  const expiresAt = getExpiresAt()
  const now = Math.floor(Date.now() / 1000)

  // Still valid (with 60s buffer)
  if (expiresAt && expiresAt - 60 > now) {
    return token
  }

  if (!refreshInFlight) {
    refreshInFlight = refreshSession().finally(() => {
      refreshInFlight = null
    })
  }

  return refreshInFlight
}
