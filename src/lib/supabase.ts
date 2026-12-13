import axios, { type AxiosError, type InternalAxiosRequestConfig } from 'axios'
import { attachLoadingInterceptor } from '@/lib/httpLoading'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

type RetryConfig = InternalAxiosRequestConfig & { _retry?: boolean }

/** Axios client for Supabase Auth / REST / Storage */
export const supabaseAuthApi = axios.create({
  baseURL: `${supabaseUrl}`,
  headers: {
    apikey: supabaseAnonKey,
    Authorization: `Bearer ${supabaseAnonKey}`,
    'Content-Type': 'application/json',
  },
})

attachLoadingInterceptor(supabaseAuthApi)

function isAuthTokenRequest(url?: string) {
  if (!url) return false
  return url.includes('/auth/v1/token') || url.includes('/auth/v1/signup')
}

// Attach a fresh user JWT to every non-auth request
supabaseAuthApi.interceptors.request.use(async (config) => {
  if (isAuthTokenRequest(config.url)) {
    return config
  }

  const { getValidToken } = await import('@/features/auth/services/auth')
  const token = await getValidToken()
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// If JWT expired mid-request, refresh once and retry
supabaseAuthApi.interceptors.response.use(
  (response) => response,
  async (error: AxiosError<{ message?: string; code?: string }>) => {
    const original = error.config as RetryConfig | undefined
    const message = error.response?.data?.message
    const isExpired =
      error.response?.status === 401 ||
      message === 'JWT expired' ||
      error.response?.data?.code === 'PGRST303'

    if (
      !original ||
      original._retry ||
      !isExpired ||
      isAuthTokenRequest(original.url)
    ) {
      return Promise.reject(error)
    }

    original._retry = true

    try {
      const { refreshSession } = await import('@/features/auth/services/auth')
      const token = await refreshSession()
      original.headers.Authorization = `Bearer ${token}`
      return supabaseAuthApi.request(original)
    } catch {
      const { logOut } = await import('@/features/auth/services/auth')
      logOut()
      return Promise.reject(error)
    }
  },
)
