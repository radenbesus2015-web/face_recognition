'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'
import { toast } from 'sonner'

interface Settings {
  theme: 'light' | 'dark'
  baseInterval: number
  language: string
  attendance: {
    sendWidth: number
    jpegQuality: number
  }
  funMeter: {
    sendWidth: number
    jpegQuality: number
  }
}

const DEFAULT_SETTINGS: Settings = {
  theme: 'light',
  baseInterval: 200,
  language: 'id',
  attendance: {
    sendWidth: 480,
    jpegQuality: 1,
  },
  funMeter: {
    sendWidth: 480,
    jpegQuality: 1,
  },
}

interface SettingsContextType {
  settings: Settings
  updateSettings: (updates: Partial<Settings>) => void
  resetSettings: () => void
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined)

function loadSettings(): Settings {
  if (typeof window === 'undefined') return DEFAULT_SETTINGS
  
  try {
    const raw = localStorage.getItem('appSettings')
    if (!raw) return DEFAULT_SETTINGS
    
    const parsed = JSON.parse(raw)
    return { ...DEFAULT_SETTINGS, ...parsed }
  } catch (err) {
    console.warn('Failed to load settings:', err)
    return DEFAULT_SETTINGS
  }
}

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS)

  useEffect(() => {
    const loaded = loadSettings()
    setSettings(loaded)
  }, [])

  useEffect(() => {
    if (typeof window === 'undefined') return
    try {
      localStorage.setItem('appSettings', JSON.stringify(settings))
    } catch (err) {
      console.warn('Failed to save settings:', err)
    }
  }, [settings])

  const updateSettings = (updates: Partial<Settings>) => {
    setSettings(prev => ({ ...prev, ...updates }))
  }

  const resetSettings = () => {
    setSettings(DEFAULT_SETTINGS)
    toast.success('Pengaturan dikembalikan ke bawaan.')
  }

  return (
    <SettingsContext.Provider value={{ settings, updateSettings, resetSettings }}>
      {children}
    </SettingsContext.Provider>
  )
}

export function useSettings() {
  const context = useContext(SettingsContext)
  if (context === undefined) {
    throw new Error('useSettings must be used within SettingsProvider')
  }
  return context
}

