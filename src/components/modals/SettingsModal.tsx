'use client'

import * as React from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useSettings } from "@/contexts/SettingsContext"
import { useI18n } from "@/contexts/I18nContext"
import { useTheme } from "@/contexts/ThemeProvider"

interface SettingsModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function SettingsModal({ open, onOpenChange }: SettingsModalProps) {
  const { settings, updateSettings, resetSettings } = useSettings()
  const { t, available: languageOptions } = useI18n()
  const { theme, setTheme } = useTheme()
  
  const [formData, setFormData] = React.useState({
    theme: settings.theme,
    language: settings.language,
    baseInterval: settings.baseInterval,
    attendanceSendWidth: settings.attendance.sendWidth,
    attendanceJpegQuality: settings.attendance.jpegQuality,
    funSendWidth: settings.funMeter.sendWidth,
    funJpegQuality: settings.funMeter.jpegQuality,
  })

  React.useEffect(() => {
    setFormData({
      theme: settings.theme,
      language: settings.language,
      baseInterval: settings.baseInterval,
      attendanceSendWidth: settings.attendance.sendWidth,
      attendanceJpegQuality: settings.attendance.jpegQuality,
      funSendWidth: settings.funMeter.sendWidth,
      funJpegQuality: settings.funMeter.jpegQuality,
    })
  }, [settings])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    updateSettings({
      theme: formData.theme,
      language: formData.language,
      baseInterval: formData.baseInterval,
      attendance: {
        sendWidth: formData.attendanceSendWidth,
        jpegQuality: formData.attendanceJpegQuality,
      },
      funMeter: {
        sendWidth: formData.funSendWidth,
        jpegQuality: formData.funJpegQuality,
      },
    })
    
    setTheme(formData.theme)
    onOpenChange(false)
  }

  const handleReset = () => {
    resetSettings()
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Pengaturan</DialogTitle>
          <DialogDescription>
            Sesuaikan pengaturan aplikasi sesuai kebutuhan Anda
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Theme */}
          <div className="space-y-2">
            <Label htmlFor="theme">Tema</Label>
            <Select
              value={formData.theme}
              onValueChange={(value) => setFormData(prev => ({ ...prev, theme: value as 'light' | 'dark' }))}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="light">Terang</SelectItem>
                <SelectItem value="dark">Gelap</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Language */}
          <div className="space-y-2">
            <Label htmlFor="language">Bahasa</Label>
            <Select
              value={formData.language}
              onValueChange={(value) => setFormData(prev => ({ ...prev, language: value }))}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {languageOptions.map((option) => (
                  <SelectItem key={option.code} value={option.code}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Base Interval */}
          <div className="space-y-2">
            <Label htmlFor="baseInterval">Interval Dasar (ms)</Label>
            <Input
              id="baseInterval"
              type="number"
              min="200"
              max="10000"
              value={formData.baseInterval}
              onChange={(e) => setFormData(prev => ({ ...prev, baseInterval: Number(e.target.value) }))}
            />
          </div>

          {/* Attendance Settings */}
          <div className="space-y-4">
            <h3 className="text-sm font-medium">Pengaturan Absensi</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="attendanceWidth">Lebar Kirim (px)</Label>
                <Input
                  id="attendanceWidth"
                  type="number"
                  min="120"
                  max="1920"
                  value={formData.attendanceSendWidth}
                  onChange={(e) => setFormData(prev => ({ ...prev, attendanceSendWidth: Number(e.target.value) }))}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="attendanceQuality">Kualitas JPEG</Label>
                <Input
                  id="attendanceQuality"
                  type="number"
                  min="0.1"
                  max="1"
                  step="0.1"
                  value={formData.attendanceJpegQuality}
                  onChange={(e) => setFormData(prev => ({ ...prev, attendanceJpegQuality: Number(e.target.value) }))}
                />
              </div>
            </div>
          </div>

          {/* Fun Meter Settings */}
          <div className="space-y-4">
            <h3 className="text-sm font-medium">Pengaturan Fun Meter</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="funWidth">Lebar Kirim (px)</Label>
                <Input
                  id="funWidth"
                  type="number"
                  min="160"
                  max="1920"
                  value={formData.funSendWidth}
                  onChange={(e) => setFormData(prev => ({ ...prev, funSendWidth: Number(e.target.value) }))}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="funQuality">Kualitas JPEG</Label>
                <Input
                  id="funQuality"
                  type="number"
                  min="0.1"
                  max="1"
                  step="0.1"
                  value={formData.funJpegQuality}
                  onChange={(e) => setFormData(prev => ({ ...prev, funJpegQuality: Number(e.target.value) }))}
                />
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-between">
            <Button type="button" variant="outline" onClick={handleReset}>
              Reset
            </Button>
            <div className="space-x-2">
              <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
                Batal
              </Button>
              <Button type="submit">
                Simpan
              </Button>
            </div>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}

export default SettingsModal
