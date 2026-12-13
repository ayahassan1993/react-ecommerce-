import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { Spin } from 'antd'
import { getPendingCount, subscribeLoading } from '@/services/httpLoading'

type LoadingContextValue = {
  isLoading: boolean
  pending: number
}

const LoadingContext = createContext<LoadingContextValue>({
  isLoading: false,
  pending: 0,
})

export function LoadingProvider({ children }: { children: ReactNode }) {
  const [pending, setPending] = useState(getPendingCount)

  useEffect(() => subscribeLoading(setPending), [])

  const isLoading = pending > 0

  return (
    <LoadingContext.Provider value={{ isLoading, pending }}>
      {children}
      {isLoading && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/20">
          <Spin size="large" />
        </div>
      )}
    </LoadingContext.Provider>
  )
}

export function useLoading() {
  return useContext(LoadingContext)
}
