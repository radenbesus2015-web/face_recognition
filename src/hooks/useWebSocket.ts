import { useEffect, useRef, useState } from 'react'
import { io, Socket } from 'socket.io-client'
import CONFIG from '@/lib/config'

export interface WebSocketMessage {
  type: string
  data: any
  timestamp?: number
}

export interface UseWebSocketOptions {
  autoConnect?: boolean
  reconnect?: boolean
  reconnectAttempts?: number
  reconnectInterval?: number
}

export function useWebSocket(options: UseWebSocketOptions = {}) {
  const {
    autoConnect = true,
    reconnect = true,
    reconnectAttempts = 5,
    reconnectInterval = 3000
  } = options

  const [socket, setSocket] = useState<Socket | null>(null)
  const [isConnected, setIsConnected] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const reconnectTimeoutRef = useRef<NodeJS.Timeout | null>(null)
  const reconnectAttemptsRef = useRef(0)

  const connect = () => {
    if (socket?.connected) return

    try {
      const newSocket = io(CONFIG.WS_API, {
        transports: ['websocket'],
        upgrade: false,
        rememberUpgrade: false,
        timeout: 20000,
        forceNew: true
      })

      newSocket.on('connect', () => {
        console.log('WebSocket connected')
        setIsConnected(true)
        setError(null)
        reconnectAttemptsRef.current = 0
      })

      newSocket.on('disconnect', (reason) => {
        console.log('WebSocket disconnected:', reason)
        setIsConnected(false)
        
        if (reconnect && reason !== 'io client disconnect') {
          scheduleReconnect()
        }
      })

      newSocket.on('connect_error', (err) => {
        console.error('WebSocket connection error:', err)
        setError(err.message)
        setIsConnected(false)
        
        if (reconnect) {
          scheduleReconnect()
        }
      })

      setSocket(newSocket)
    } catch (err) {
      console.error('Failed to create WebSocket connection:', err)
      setError(err instanceof Error ? err.message : 'Unknown error')
    }
  }

  const disconnect = () => {
    if (reconnectTimeoutRef.current) {
      clearTimeout(reconnectTimeoutRef.current)
      reconnectTimeoutRef.current = null
    }
    
    if (socket) {
      socket.disconnect()
      setSocket(null)
      setIsConnected(false)
    }
  }

  const scheduleReconnect = () => {
    if (reconnectAttemptsRef.current >= reconnectAttempts) {
      console.log('Max reconnection attempts reached')
      setError('Max reconnection attempts reached')
      return
    }

    if (reconnectTimeoutRef.current) {
      clearTimeout(reconnectTimeoutRef.current)
    }

    reconnectTimeoutRef.current = setTimeout(() => {
      reconnectAttemptsRef.current++
      console.log(`Reconnection attempt ${reconnectAttemptsRef.current}/${reconnectAttempts}`)
      connect()
    }, reconnectInterval)
  }

  const emit = (event: string, data?: any) => {
    if (socket?.connected) {
      socket.emit(event, data)
    } else {
      console.warn('WebSocket not connected, cannot emit event:', event)
    }
  }

  const on = (event: string, callback: (data: any) => void) => {
    if (socket) {
      socket.on(event, callback)
    }
  }

  const off = (event: string, callback?: (data: any) => void) => {
    if (socket) {
      if (callback) {
        socket.off(event, callback)
      } else {
        socket.off(event)
      }
    }
  }

  useEffect(() => {
    if (autoConnect) {
      connect()
    }

    return () => {
      disconnect()
    }
  }, [autoConnect])

  return {
    socket,
    isConnected,
    error,
    connect,
    disconnect,
    emit,
    on,
    off
  }
}