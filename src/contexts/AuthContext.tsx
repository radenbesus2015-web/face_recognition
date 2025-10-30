'use client'

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { request, setAuthHeader, setQueryToken } from '@/utils/api'
import { toast } from 'sonner'

interface User {
  username: string
  name?: string
  is_admin?: boolean
  is_owner?: boolean
  api_key?: string
}

interface AuthContextType {
  user: User | null
  loading: boolean
  login: (username: string, password: string) => Promise<void>
  logout: () => Promise<void>
  refresh: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  const setAuthToken = useCallback((token: string | null) => {
    if (token) {
      setAuthHeader(() => ({ Authorization: `Bearer ${token}` }))
      setQueryToken(() => token)
      localStorage.setItem('api_key', token)
    } else {
      setAuthHeader(() => null)
      setQueryToken(null)
      localStorage.removeItem('api_key')
    }
  }, [])

  const fetchUser = useCallback(async () => {
    try {
      const data = await request('auth/me', { method: 'GET' })
      setUser(data?.user || null)
    } catch (error) {
      setUser(null)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    // Setup auth header from localStorage
    const token = localStorage.getItem('api_key')
    if (token) {
      setAuthToken(token)
      fetchUser()
    } else {
      setLoading(false)
    }
  }, [setAuthToken, fetchUser])

  const login = async (username: string, password: string) => {
    try {
      const data = await request('auth/login', {
        method: 'POST',
        body: { username, password },
      })
      const token = data?.user?.api_key
      if (token) {
        setAuthToken(token)
      }
      await fetchUser()
      toast.success(`Selamat datang, ${username}!`)
    } catch (error: any) {
      toast.error(error?.message || 'Login gagal')
      throw error
    }
  }

  const logout = async () => {
    try {
      await request('auth/logout', { method: 'POST' })
    } catch (e) {
      console.warn('logout request failed:', e)
    }
    setAuthToken(null)
    setUser(null)
    toast.success('Berhasil keluar')
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, refresh: fetchUser }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}

