import type { ReactNode } from 'react'
import { LoadingSpinner } from './loading-spinner'
import { ErrorState } from './error-state'

interface QueryStateProps {
  isPending: boolean
  isError: boolean
  error?: unknown
  onRetry?: () => void
  children: ReactNode
}

export function QueryState({
  isPending,
  isError,
  error,
  onRetry,
  children,
}: QueryStateProps) {
  if (isPending) return <LoadingSpinner />
  if (isError) {
    const message = error instanceof Error ? error.message : undefined
    return <ErrorState message={message} onRetry={onRetry} />
  }
  return <>{children}</>
}
