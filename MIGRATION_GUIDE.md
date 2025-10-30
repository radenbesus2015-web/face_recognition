# Panduan Migrasi dari Vue ke Next.js

## Ringkasan
Aplikasi ini memiliki **348 komponen Vue** yang perlu dikonversi ke Next.js dengan React. Ini adalah migrasi yang sangat besar.

## Struktur yang Sudah Dibuat

### 1. Next.js Setup ✓
- `package-nextjs.json` - Dependencies untuk Next.js
- `next.config.js` - Konfigurasi Next.js
- `tsconfig.json` - TypeScript configuration
- `tailwind.config.js` - Tailwind CSS config
- `postcss.config.js` - PostCSS config

### 2. App Directory ✓
- `app/layout.tsx` - Root layout
- `app/globals.css` - Global styles
- `app/page.tsx` - Home page

### 3. Utilities (Sudah Dikonversi) ✓
- `src/utils/api.ts` - HTTP client dengan axios
- `src/utils/format.ts` - Formatting utilities
- `src/lib/config.ts` - Configuration

## Yang Perlu Dilakukan

### 1. Env Variables
Buat file `.env.local`:
```env
NEXT_PUBLIC_WS_HTTP_BASE=
NEXT_PUBLIC_TLS_CONNECTION=auto
```

### 2. Konversi Komponen Vue → React

Untuk setiap komponen Vue di `src/components`, gunakan pattern ini:

**Vue (sebelumnya)**:
```vue
<script setup>
import { ref } from 'vue'
const count = ref(0)
</script>
<template>
  <button @click="count++">{{ count }}</button>
</template>
```

**React (hasilnya)**:
```tsx
'use client'
import { useState } from 'react'

export default function Button() {
  const [count, setCount] = useState(0)
  
  return <button onClick={() => setCount(count + 1)}>{count}</button>
}
```

### 3. Konversi Composables → Hooks

**Vue Composable**:
```js
// composables/useAuth.js
export function useAuth() {
  const user = inject('auth')
  return user
}
```

**React Hook**:
```ts
// hooks/useAuth.ts
import { useContext } from 'react'
import { AuthContext } from '@/contexts/AuthContext'

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used within AuthProvider')
  return context
}
```

### 4. Setup Context Providers

Buat providers untuk:
- Theme (dark/light mode)
- Auth (user state)
- Settings
- i18n
- WebSocket

### 5. Routing Next.js

**Vue Router**:
```js
{
  path: '/attendance',
  name: 'attendance',
  component: AttendancePage
}
```

**Next.js App Router**:
```
app/
  attendance/
    page.tsx
```

### 6. UI Components (348 komponen)

Komponen di `src/components/ui/` perlu dikonversi dari Vue ke React:
- Button, Card, Dialog, Table, dll
- Gunakan `'use client'` directive untuk components yang perlu interactivity

### 7. Pages (7 halaman default + 7 halaman admin)

Konversi dari Vue SFC ke React TSX:
- `src/pages/default/` → `app/*/page.tsx`
- `src/pages/admin/` → `app/admin/*/page.tsx`

### 8. State Management

**Vue**: Provide/Inject
**React**: Context API + Custom Hooks

### 9. WebSocket

Migrate dari `socket.io-client` Vue ke React hooks:
- `src/utils/ws.js` → `src/hooks/useWebSocket.ts`

### 10. Forms & Validation

**Vue**: vee-validate
**React**: react-hook-form + zod

## Script Konversi Otomatis

Untuk mempercepat proses, gunakan script:

```bash
# Install dependencies Next.js
npm install -D typescript @types/react @types/node

# Run conversion helper
# (Script konversi perlu dibuat)
```

## Langkah-Langkah Implementasi

1. ✅ Setup Next.js config
2. ✅ Setup App Router structure
3. ✅ Konversi utils
4. ⏳ Konversi Context Providers
5. ⏳ Konversi UI Components (348 komponen)
6. ⏳ Konversi Pages (14 halaman)
7. ⏳ Konversi Modals
8. ⏳ Setup Authentication
9. ⏳ Setup WebSocket
10. ⏳ Testing & Fixes

## Estimasi Waktu

- Setup Infrastructure: 1-2 jam ✓
- Konversi Utils: 2-3 jam ✓
- Konversi 348 UI Components: 40-60 jam
- Konversi Pages: 20-30 jam
- Setup & Testing: 10-15 jam

**Total: ~75-100 jam kerja**

## Catatan Penting

1. Gunakan `'use client'` untuk components yang perlu client-side interactivity
2. Keep server components possible untuk performance
3. Maintain styling yang sama dengan Tailwind CSS
4. Test setiap fitur setelah konversi
5. Update imports dari `@/` ke relative atau absolute paths

## Bantuan Lebih Lanjut

Untuk konsultasi atau bantuan teknis, hubungi tim development.

