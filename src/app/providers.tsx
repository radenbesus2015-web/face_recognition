'use client'

import { useEffect } from 'react'
import { ThemeProvider } from '@/contexts/ThemeProvider'
import { AuthProvider } from '@/contexts/AuthContext'
import { I18nProvider } from '@/contexts/I18nContext'
import { SettingsProvider } from '@/contexts/SettingsContext'
import { setApiBase } from '@/utils/api'
import { CONFIG } from '@/lib/config'
import { Toaster } from 'sonner'

function ApiInitializer() {
  useEffect(() => {
    // Initialize API base URL
    setApiBase(CONFIG.HTTP_API)
  }, [])
  return null
}

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <I18nProvider>
        <SettingsProvider>
          <AuthProvider>
            <ApiInitializer />
            <Toaster 
              position="bottom-right"
              richColors
              closeButton
            />
            {children}
          </AuthProvider>
        </SettingsProvider>
      </I18nProvider>
    </ThemeProvider>
  )
}
