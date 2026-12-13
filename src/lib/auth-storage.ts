import type { AuthSession } from '@/features/auth/types/user.types'

const STORAGE_KEY = 'elegance_auth_session'

export function saveSession(session: AuthSession) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(session))
}

export function getSession(): AuthSession | null {
  const raw = localStorage.getItem(STORAGE_KEY)
  if (!raw) return null

  try {
    return JSON.parse(raw) as AuthSession
  } catch {
    localStorage.removeItem(STORAGE_KEY)
    return null
  }
}

export function clearSession() {
  localStorage.removeItem(STORAGE_KEY)
}
