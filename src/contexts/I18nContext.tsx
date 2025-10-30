'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'
import idMessages from '@/i18n/locales/id.json'
import enMessages from '@/i18n/locales/en.json'

const messages = {
  id: idMessages,
  en: enMessages,
}

const LANGUAGE_OPTIONS = [
  { code: 'id', label: 'Bahasa Indonesia' },
  { code: 'en', label: 'English' },
]

interface I18nContextType {
  locale: string
  setLocale: (locale: string) => void
  t: (key: string, fallback?: string, values?: Record<string, string>) => string
  available: typeof LANGUAGE_OPTIONS
}

const I18nContext = createContext<I18nContextType | undefined>(undefined)

function resolveLocale(locale: string): string {
  const validCodes = Object.keys(messages)
  if (validCodes.includes(locale)) return locale
  const normal = String(locale || '').toLowerCase()
  return validCodes.includes(normal) ? normal : 'id'
}

function readMessage(locale: string, path: string): string | undefined {
  const bag = messages[locale as keyof typeof messages]
  if (!bag) return undefined
  return path.split('.').reduce((acc: any, part: string) => {
    if (acc && Object.prototype.hasOwnProperty.call(acc, part)) {
      return acc[part]
    }
    return undefined
  }, bag)
}

function formatMessage(message: string, values?: Record<string, string>): string {
  if (!values || typeof values !== 'object') return message
  let output = String(message)
  for (const [token, value] of Object.entries(values)) {
    const pattern = new RegExp(`\\{${token}\\}`, 'g')
    output = output.replace(pattern, String(value))
  }
  return output
}

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState('id')

  useEffect(() => {
    const stored = localStorage.getItem('app-language')
    if (stored && (stored === 'id' || stored === 'en')) {
      setLocaleState(stored)
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('app-language', locale)
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('lang', locale)
    }
  }, [locale])

  const setLocale = (newLocale: string) => {
    const resolved = resolveLocale(newLocale)
    if (locale !== resolved) {
      setLocaleState(resolved)
    }
  }

  const t = (key: string, fallback?: string, values?: Record<string, string>): string => {
    if (!key) return fallback ?? ''

    const current = readMessage(locale, key)
    if (current !== undefined) return formatMessage(current, values)
    
    if (locale !== 'id') {
      const fallbackMsg = readMessage('id', key)
      if (fallbackMsg !== undefined) return formatMessage(fallbackMsg, values)
    }
    
    const base = fallback ?? key
    return formatMessage(base, values)
  }

  return (
    <I18nContext.Provider value={{ locale, setLocale, t, available: LANGUAGE_OPTIONS }}>
      {children}
    </I18nContext.Provider>
  )
}

export function useI18n() {
  const context = useContext(I18nContext)
  if (context === undefined) {
    throw new Error('useI18n must be used within I18nProvider')
  }
  return context
}

