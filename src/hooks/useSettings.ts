'use client'

import { useSettings } from '@/contexts/SettingsContext'
import { useCallback } from 'react'

export function useSetting(key: string, options?: { 
  clamp?: { min?: number; max?: number; round?: boolean }
}) {
  const { settings, updateSettings } = useSettings()

  const getValue = useCallback((obj: any, path: string) => {
    return path.split('.').reduce((o, p) => o?.[p], obj)
  }, [])

  const value = getValue(settings, key)

  const setValue = useCallback((newValue: any) => {
    const updates: any = {}
    const keys = key.split('.')
    
    if (keys.length === 1) {
      updates[key] = newValue
    } else {
      const lastKey = keys.pop()
      const rest = keys.join('.')
      const obj = getValue(updates, rest) || {}
      if (lastKey) obj[lastKey] = newValue
    }
    
    updateSettings(updates)
  }, [key, updateSettings])

  // Apply clamping if options provided
  const processedValue = options?.clamp 
    ? (() => {
        let val = value
        if (typeof val === 'number') {
          if (options.clamp.min !== undefined) val = Math.max(options.clamp.min, val)
          if (options.clamp.max !== undefined) val = Math.min(options.clamp.max, val)
          if (options.clamp.round) val = Math.round(val)
        }
        return val
      })()
    : value

  return { 
    value: processedValue, 
    setValue, 
    update: setValue 
  }
}

