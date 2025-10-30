import { useState, useCallback } from 'react'
import { request, jsonPost, download, HttpError } from '@/utils/api'

export interface ApiResponse<T = any> {
  data: T
  success: boolean
  message?: string
}

export interface UseApiOptions {
  onSuccess?: (data: any) => void
  onError?: (error: HttpError) => void
  showToast?: boolean
}

export function useApi() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<HttpError | null>(null)

  const execute = useCallback(async <T = any>(
    apiCall: () => Promise<T>,
    options: UseApiOptions = {}
  ): Promise<T | null> => {
    const { onSuccess, onError, showToast = true } = options

    try {
      setLoading(true)
      setError(null)

      const result = await apiCall()
      
      if (onSuccess) {
        onSuccess(result)
      }

      return result
    } catch (err) {
      const httpError = err instanceof HttpError ? err : new HttpError('Unknown error', 500)
      setError(httpError)

      if (onError) {
        onError(httpError)
      }

      if (showToast) {
        // You can integrate with toast here
        console.error('API Error:', httpError.message)
      }

      return null
    } finally {
      setLoading(false)
    }
  }, [])

  const get = useCallback(async (
    url: string,
    options: UseApiOptions = {}
  ): Promise<any | null> => {
    return execute(() => request('GET', url), options)
  }, [execute])

  const post = useCallback(async (
    url: string,
    data?: any,
    options: UseApiOptions = {}
  ): Promise<any | null> => {
    return execute(() => jsonPost(url, data), options)
  }, [execute])

  const put = useCallback(async (
    url: string,
    data?: any,
    options: UseApiOptions = {}
  ): Promise<any | null> => {
    return execute(() => request('PUT', url, data), options)
  }, [execute])

  const del = useCallback(async (
    url: string,
    options: UseApiOptions = {}
  ): Promise<any | null> => {
    return execute(() => request('DELETE', url), options)
  }, [execute])

  const downloadFile = useCallback(async (
    url: string,
    filename?: string,
    options: UseApiOptions = {}
  ): Promise<void> => {
    await execute(() => download(url, filename), options)
  }, [execute])

  return {
    loading,
    error,
    execute,
    get,
    post,
    put,
    delete: del,
    downloadFile
  }
}
