'use client'

import * as React from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useAuth } from "@/contexts/AuthContext"
import { useI18n } from "@/contexts/I18nContext"

interface AuthModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  defaultTab?: 'login' | 'register'
}

export function AuthModal({ open, onOpenChange, defaultTab = 'login' }: AuthModalProps) {
  const [tab, setTab] = React.useState<'login' | 'register'>(defaultTab)
  const [loginForm, setLoginForm] = React.useState({ username: '', password: '' })
  const [registerForm, setRegisterForm] = React.useState({ 
    username: '', 
    password: '', 
    confirmPassword: '' 
  })
  const [loading, setLoading] = React.useState(false)
  const [error, setError] = React.useState('')
  
  const { login } = useAuth()
  const { t } = useI18n()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    if (loading) return
    
    setLoading(true)
    setError('')
    
    try {
      await login(loginForm.username, loginForm.password)
      onOpenChange(false)
      setLoginForm({ username: '', password: '' })
    } catch (err: any) {
      setError(err?.message || 'Login gagal')
    } finally {
      setLoading(false)
    }
  }

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()
    if (loading) return
    
    if (registerForm.password !== registerForm.confirmPassword) {
      setError('Konfirmasi password tidak cocok')
      return
    }
    
    if (registerForm.password.length < 6) {
      setError('Password minimal 6 karakter')
      return
    }
    
    setLoading(true)
    setError('')
    
    try {
      // TODO: Implement register API
      console.log('Register:', registerForm)
      setError('Fitur registrasi belum tersedia')
    } catch (err: any) {
      setError(err?.message || 'Registrasi gagal')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>
            {tab === 'login' ? 'Masuk' : 'Daftar'}
          </DialogTitle>
          <DialogDescription>
            {tab === 'login' 
              ? 'Masuk ke akun Anda untuk melanjutkan'
              : 'Buat akun baru untuk mengakses sistem'
            }
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {/* Tab buttons */}
          <div className="flex space-x-2">
            <Button
              variant={tab === 'login' ? 'default' : 'outline'}
              onClick={() => setTab('login')}
              className="flex-1"
            >
              Masuk
            </Button>
            <Button
              variant={tab === 'register' ? 'default' : 'outline'}
              onClick={() => setTab('register')}
              className="flex-1"
            >
              Daftar
            </Button>
          </div>

          {/* Error message */}
          {error && (
            <div className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">
              {error}
            </div>
          )}

          {/* Login Form */}
          {tab === 'login' && (
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="login-username">Username</Label>
                <Input
                  id="login-username"
                  value={loginForm.username}
                  onChange={(e) => setLoginForm(prev => ({ ...prev, username: e.target.value }))}
                  placeholder="Masukkan username"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="login-password">Password</Label>
                <Input
                  id="login-password"
                  type="password"
                  value={loginForm.password}
                  onChange={(e) => setLoginForm(prev => ({ ...prev, password: e.target.value }))}
                  placeholder="Masukkan password"
                  required
                />
              </div>
              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? 'Memproses...' : 'Masuk'}
              </Button>
            </form>
          )}

          {/* Register Form */}
          {tab === 'register' && (
            <form onSubmit={handleRegister} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="register-username">Username</Label>
                <Input
                  id="register-username"
                  value={registerForm.username}
                  onChange={(e) => setRegisterForm(prev => ({ ...prev, username: e.target.value }))}
                  placeholder="Masukkan username"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="register-password">Password</Label>
                <Input
                  id="register-password"
                  type="password"
                  value={registerForm.password}
                  onChange={(e) => setRegisterForm(prev => ({ ...prev, password: e.target.value }))}
                  placeholder="Masukkan password"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="register-confirm">Konfirmasi Password</Label>
                <Input
                  id="register-confirm"
                  type="password"
                  value={registerForm.confirmPassword}
                  onChange={(e) => setRegisterForm(prev => ({ ...prev, confirmPassword: e.target.value }))}
                  placeholder="Konfirmasi password"
                  required
                />
              </div>
              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? 'Memproses...' : 'Daftar'}
              </Button>
            </form>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default AuthModal
