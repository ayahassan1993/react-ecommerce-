import type { AxiosInstance, InternalAxiosRequestConfig } from 'axios'

type Listener = (pending: number) => void

let pending = 0
const listeners = new Set<Listener>()

function notify() {
  listeners.forEach((listener) => listener(pending))
}

export function startLoading() {
  pending += 1
  notify()
}

export function stopLoading() {
  pending = Math.max(0, pending - 1)
  notify()
}

export function getPendingCount() {
  return pending
}

/** Subscribe to pending-request count changes (used by LoadingProvider) */
export function subscribeLoading(listener: Listener) {
  listeners.add(listener)
  listener(pending)
  return () => {
    listeners.delete(listener)
  }
}

type LoadingConfig = InternalAxiosRequestConfig & {
  skipLoading?: boolean
}

/**
 * Attach global loading interceptors to an axios instance
 * (same idea as Angular HttpInterceptor).
 *
 * Skip for one request:
 *   api.get('/x', { skipLoading: true })
 */
export function attachLoadingInterceptor(client: AxiosInstance) {
  client.interceptors.request.use((config: LoadingConfig) => {
    if (!config.skipLoading) {
      startLoading()
    }
    return config
  })

  client.interceptors.response.use(
    (response) => {
      const config = response.config as LoadingConfig
      if (!config.skipLoading) {
        stopLoading()
      }
      return response
    },
    (error) => {
      const config = error.config as LoadingConfig | undefined
      if (!config?.skipLoading) {
        stopLoading()
      }
      return Promise.reject(error)
    },
  )
}
