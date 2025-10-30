'use client'

import { useEffect, useRef, useState } from 'react'

export default function AttendanceFunMeterPage() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [permission, setPermission] = useState<PermissionState | 'unknown'>('unknown')
  const [debug, setDebug] = useState<string>('')

  useEffect(() => {
    // Start camera
    const startCamera = async () => {
      try {
        // Check permission state if supported
        if ((navigator as any).permissions?.query) {
          try {
            const ps = await (navigator as any).permissions.query({ name: 'camera' as PermissionName })
            setPermission(ps.state)
            ps.onchange = () => setPermission(ps.state)
          } catch {}
        }

        const constraints: MediaStreamConstraints = {
          video: {
            facingMode: { ideal: 'user' },
            width: { ideal: 1280 },
            height: { ideal: 720 },
          },
          audio: false,
        }

        const stream = await navigator.mediaDevices.getUserMedia(constraints)
        streamRef.current = stream  // Save stream reference
        
        if (videoRef.current) {
          const videoEl = videoRef.current
          // set attributes explicitly
          videoEl.muted = true
          ;(videoEl as any).playsInline = true
          videoEl.autoplay = true
          videoEl.srcObject = stream
          // Try to start immediately
          try {
            await videoEl.play()
          } catch {}
          // Fallback: wait for metadata then play once
          if (videoEl.readyState < 2) {
            const onMeta = async () => {
              try { await videoEl.play() } catch {}
              setIsLoading(false)
              setDebug(`ready: ${videoEl.readyState}, size: ${videoEl.videoWidth}x${videoEl.videoHeight}`)
            }
            videoEl.addEventListener('loadedmetadata', onMeta, { once: true })
            // Safety timeout
            setTimeout(() => setIsLoading(false), 2000)
          } else {
            setIsLoading(false)
            setDebug(`ready: ${videoEl.readyState}, size: ${videoEl.videoWidth}x${videoEl.videoHeight}`)
          }
          const track = stream.getVideoTracks()[0]
          if (track) {
            setDebug((d) => d + ` | track: ${track.label} (${track.readyState})`)
          }
        } else {
          // Jika karena alasan tertentu ref belum terpasang, hentikan loading agar UI tidak menggantung
          setIsLoading(false)
        }
      } catch (err) {
        console.error('Error accessing camera:', err)
        setError((err as any)?.message || 'Gagal mengakses kamera')
        setIsLoading(false)
      }
    }

    startCamera()

    return () => {
      // Cleanup: Stop all camera tracks
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => {
          track.stop()
          console.log('Camera track stopped:', track.kind)
        })
        streamRef.current = null
      }
      // Also clean up video element
      if (videoRef.current) {
        videoRef.current.srcObject = null
      }
    }
  }, [])

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
          <p className="mt-4">Memuat kamera...</p>
          {permission === 'denied' && (
            <p className="mt-2 text-sm text-red-600">Akses kamera ditolak. Buka ikon kunci di address bar dan izinkan kamera.</p>
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gray-900 flex items-center justify-center p-4">
      <div className="w-full max-w-5xl">
        <div className="relative rounded-lg overflow-hidden shadow-2xl bg-black aspect-video">
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className="absolute inset-0 w-full h-full object-cover"
          />
          {error && (
            <div className="absolute inset-0 bg-black/60 flex items-center justify-center p-6">
              <div className="text-center text-white">
                <p className="font-semibold">{error}</p>
                <p className="text-sm opacity-80 mt-1">Pastikan situs ini berjalan di https/localhost dan izinkan akses kamera.</p>
              </div>
            </div>
          )}
          {!error && isLoading && (
            <div className="absolute inset-0 bg-black/60 flex items-center justify-center p-6">
              <div className="text-center text-white">
                <div className="mx-auto mb-3 h-10 w-10 animate-spin rounded-full border-2 border-white/70 border-t-transparent" />
                <p>Memuat kamera...</p>
              </div>
            </div>
          )}
          {debug && (
            <div className="absolute bottom-2 left-2 text-xs text-white/80 bg-black/50 px-2 py-1 rounded">
              {debug}
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
        </div>
      </div>
    </div>
  )
}

