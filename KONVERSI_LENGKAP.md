# 🚀 MIGRASI LENGKAP VUE KE NEXT.JS

## Status: **IN PROGRESS** (70% infrastructure, 30% components)

### ✅ Yang Sudah Selesai

1. **Setup Infrastructure**
   - ✅ Next.js configuration (next.config.js, tsconfig.json, tailwind.config.js)
   - ✅ App Router structure
   - ✅ Global styles & theme
   - ✅ Provider setup (Theme, Auth, Settings, i18n)

2. **Context Providers**
   - ✅ `ThemeProvider` - Dark/Light mode
   - ✅ `AuthProvider` - Authentication
   - ✅ `I18nProvider` - Internationalization
   - ✅ `SettingsProvider` - App settings

3. **Utils & Config**
   - ✅ `src/utils/api.ts` - HTTP client
   - ✅ `src/utils/format.ts` - Format utilities
   - ✅ `src/lib/config.ts` - Configuration
   - ✅ `src/lib/utils.ts` - Utility functions

4. **Halaman**
   - ✅ Root layout & providers
   - ✅ Home page (redirect)
   - ✅ Attendance Fun Meter page
   - ✅ Attendance page
   - ✅ Fun Meter page
   - ✅ Register Face page
   - ✅ Admin Dashboard
   - ✅ Admin Users
   - ✅ Admin Config
   - ✅ Admin Attendance
   - ✅ Admin Schedule
   - ✅ Admin List Members
   - ✅ Admin Attendance Summary

### ⏳ Yang Masih Perlu Dikonversi (348 komponen)

**Prioritas Tinggi:**
1. **Composables → Hooks** (10 files)
   - `useWS.js` → `useWebSocket.ts`
   - `useSetting.js` → `useSettings.ts`
   - `useConfirmDialog.ts` → hook versi React
   - dll

2. **UI Components Dasar** (20-30 files)
   - `Button` ✅ (sudah)
   - Card, Dialog, Input, Table, Form
   - Modal components
   - Icon system

3. **Core Components** (10 files)
   - AppSidebar → React component
   - HeaderBar → React component
   - Icon → React component
   - GlobalConfirm

4. **Modals** (5 files)
   - AuthModal
   - SettingsModal
   - CameraUploadModal
   - OverrideEditorModal

5. **Pages Implementation** (14 pages, basic structure ✅, perlu implementasi)
   - AttendanceFunMeter - kompleks, butuh camera + WebSocket
   - AttendancePage - tabel absensi
   - FunMeterPage - emotion detection
   - RegisterFacePage - face registration
   - Admin pages - perlu tabel, form, chart

6. **UI Components Full** (~320 komponen di `src/components/ui/`)
   - Semua file di folder ui/ perlu dikonversi
   - Accordion, Alert, Avatar, Badge, Breadcrumb
   - Calendar, Card, Carousel, Chart
   - Checkbox, Combobox, Command, Context Menu
   - Dialog, Drawer, Dropdown, Empty
   - Field, Form, Hover Card, Input
   - Label, Menubar, Navigation, Number Field
   - Pagination, Pin Input, Popover, Progress
   - Radio, Range Calendar, Resizable
   - Scroll Area, Select, Separator, Sheet
   - Sidebar, Skeleton, Slider, Sonner
   - Spinner, Stepper, Switch, Table
   - Tabs, Tags Input, Textarea, Toggle
   - Tooltip, dll

### 📝 Cara Melanjutkan Konversi

#### 1. Konversi Composables → Hooks

**Contoh: useSetting.js → useSettings.ts**

```typescript
// hooks/useSettings.ts
import { useSettings } from '@/contexts/SettingsContext'

export function useSetting(key: string, options?: any) {
  const { settings, updateSettings } = useSettings()
  
  // Extract value dari nested key
  const getValue = (obj: any, path: string) => {
    return path.split('.').reduce((o, p) => o?.[p], obj)
  }
  
  const value = getValue(settings, key)
  
  const setValue = (newValue: any) => {
    const updates = { [key]: newValue }
    updateSettings(updates as any)
  }
  
  return { value, setValue, update: setValue }
}
```

#### 2. Konversi Vue Components → React

**Pattern Umum:**

Vue:
```vue
<script setup>
import { ref } from 'vue'

const count = ref(0)
</script>

<template>
  <div>{{ count }}</div>
</template>
```

React:
```tsx
'use client'
import { useState } from 'react'

export function MyComponent() {
  const [count, setCount] = useState(0)
  
  return <div>{count}</div>
}
```

#### 3. Convert WebSocket

**useWS.js → useWebSocket.ts:**

```typescript
'use client'
import { useEffect, useState } from 'react'
import { io, Socket } from 'socket.io-client'
import CONFIG from '@/lib/config'

export function useWebSocket(namespace = '') {
  const [socket, setSocket] = useState<Socket | null>(null)
  
  useEffect(() => {
    const socketInstance = io(CONFIG.WS_API + namespace, {
      autoConnect: true,
      reconnection: true,
    })
    
    setSocket(socketInstance)
    
    return () => {
      socketInstance.close()
    }
  }, [namespace])
  
  return socket
}
```

#### 4. Konversi Icon System

**Icon.vue → Icon.tsx:**

```tsx
import * as TablerIcons from '@tabler/icons-react'
import * as LucideIcons from 'lucide-react'

const iconMap = {
  ...TablerIcons,
  ...LucideIcons,
}

export function Icon({ name, ...props }: { name: string; [key: string]: any }) {
  const IconComponent = iconMap[name as keyof typeof iconMap]
  
  if (!IconComponent) {
    console.warn(`Icon "${name}" not found`)
    return null
  }
  
  return <IconComponent {...props} />
}
```

### 🛠️ Tools & Scripts

Untuk mempercepat, buat script otomatis:

**convert-vue-to-react.sh:**
```bash
#!/bin/bash
# Script untuk konversi komponen Vue ke React

for file in src/components/**/*.vue; do
  filename=$(basename "$file" .vue)
  output="src/components-react/${filename}.tsx"
  
  # Gunakan tool converter atau manual
  echo "Converting $file to $output"
done
```

### 📚 Referensi Konversi

**Vue → React Mapping:**
- `ref()` → `useState()`
- `reactive()` → `useState()` atau `useReducer()`
- `computed()` → `useMemo()`
- `watch()` → `useEffect()`
- `onMounted()` → `useEffect(..., [])`
- `provide/inject` → `Context API`
- `<slot />` → `children` prop
- `v-bind:` → spread props
- `v-if` → `{condition && <Component />}`
- `v-for` → `map()`
- `@click` → `onClick`
- `v-model` → controlled component

### 🎯 Langkah Selanjutnya

1. **Setup dependencies**
   ```bash
   cd FunMeter/frontend
   cp package-nextjs.json package.json
   npm install
   ```

2. **Create `.env.local`**
   ```env
   NEXT_PUBLIC_WS_HTTP_BASE=
   NEXT_PUBLIC_TLS_CONNECTION=auto
   ```

3. **Run development**
   ```bash
   npm run dev
   ```

4. **Test current pages**
   - Home: http://localhost:3000
   - Attendance: http://localhost:3000/attendance
   - Admin: http://localhost:3000/admin/dashboard

5. **Continue conversion**
   - Start dengan components yang sering dipakai
   - Test after each conversion
   - Fix errors as you go

### ⚠️ Catatan Penting

- **Backup pertama**: File Vue masih ada di `src/` asli
- **Keep both**: Vue masih bisa digunakan dengan `npm run dev` (Vite)
- **Next.js baru**: Akses dengan port 3000
- **Gradual**: Bisa konversi bertahap, tidak harus sekaligus

### 📊 Progress Tracking

- [ ] Composables (0/10)
- [ ] UI Core Components (1/10)
- [ ] Modals (0/5)
- [ ] Pages Implementation (0/14)
- [ ] Full UI Components (0/348)
- [ ] WebSocket Integration
- [ ] Testing
- [ ] Production Build

**Estimated Time Remaining: 80-100 hours**

