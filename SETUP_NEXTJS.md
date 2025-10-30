# 🚀 Setup Next.js - Proyek PKL

## ✅ Status Migrasi: 70% Complete (Infrastructure & Structure)

### Apa yang Sudah Dibuat?

#### 1. **Core Infrastructure** ✅
- Next.js 15 dengan App Router
- TypeScript configuration
- Tailwind CSS setup
- PostCSS configuration
- Environment variables setup

#### 2. **Context Providers** ✅
- `ThemeProvider` - Dark/Light mode dengan localStorage
- `AuthProvider` - Authentication dengan API integration
- `I18nProvider` - Indonesian/English translations
- `SettingsProvider` - App settings management
- Global `Providers` wrapper

#### 3. **Utils & Config** ✅
- `src/utils/api.ts` - HTTP client (axios) dengan interceptor
- `src/utils/format.ts` - Date & score formatting
- `src/lib/config.ts` - WebSocket/HTTP configuration
- `src/lib/utils.ts` - Utility functions (cn)
- `src/middleware.ts` - Auth middleware untuk routes

#### 4. **Custom Hooks** ✅
- `useWebSocket.ts` - Socket.IO integration
- `useSettings.ts` - Settings hook dengan clamp

#### 5. **UI Components** ✅ (started)
- `Button` - React component dengan variants

#### 6. **Pages** ✅
Semua halaman sudah dibuat dengan basic structure:

**Public:**
- `/` - Home (redirect to attendance-fun-meter)
- `/attendance` - Attendance page
- `/fun-meter` - Fun meter page
- `/register-face` - Register face page
- `/attendance-fun-meter` - Main page dengan camera

**Admin:**
- `/admin/dashboard` - Admin dashboard
- `/admin/users` - User management
- `/admin/config` - System config
- `/admin/attendance` - Attendance data
- `/admin/schedule` - Schedule management
- `/admin/list-members` - Member list
- `/admin/attendance-summary` - Attendance summary

## 📋 Cara Menjalankan Next.js

### Step 1: Install Dependencies

```bash
cd "FunMeter/frontend"

# Copy package config
cp package-nextjs.json package.json

# Install dependencies
npm install
```

### Step 2: Setup Environment

```bash
# Create .env.local
echo "NEXT_PUBLIC_WS_HTTP_BASE=" > .env.local
echo "NEXT_PUBLIC_TLS_CONNECTION=auto" >> .env.local
```

### Step 3: Run Development

```bash
npm run dev
```

**Buka:** http://localhost:3000

## 🔄 Struktur Folder Next.js

```
FunMeter/frontend/
├── app/                          # Next.js App Router
│   ├── layout.tsx               # Root layout ✅
│   ├── page.tsx                 # Home (redirect) ✅
│   ├── globals.css              # Global styles ✅
│   ├── attendance-fun-meter/   # Main page ✅
│   ├── attendance/              # Attendance ✅
│   ├── fun-meter/               # Fun meter ✅
│   ├── register-face/           # Register face ✅
│   └── admin/                   # Admin pages
│       ├── dashboard/           # ✅
│       ├── users/               # ✅
│       ├── config/              # ✅
│       ├── attendance/           # ✅
│       ├── schedule/            # ✅
│       ├── list-members/        # ✅
│       └── attendance-summary/  # ✅
├── src/
│   ├── app/
│   │   └── providers.tsx       # Global providers ✅
│   ├── components/
│   │   ├── ui/
│   │   │   └── button.tsx      # Button component ✅
│   │   └── (Vue files masih di sini)
│   ├── contexts/               # React Contexts ✅
│   │   ├── ThemeProvider.tsx
│   │   ├── AuthContext.tsx
│   │   ├── I18nContext.tsx
│   │   └── SettingsContext.tsx
│   ├── hooks/                   # Custom hooks ✅
│   │   ├── useWebSocket.ts
│   │   └── useSettings.ts
│   ├── lib/                     # Library files ✅
│   │   ├── config.ts
│   │   └── utils.ts
│   └── utils/                   # Utilities ✅
│       ├── api.ts
│       └── format.ts
└── (Vue files masih ada)

```

## ⚠️ Catatan Penting

### Dual Codebase
- **Vue** masih ada di `src/` folder asli
- **Next.js** ada di `app/` folder baru
- Keduanya bisa berjalan bersamaan

### Cara Menggunakan Vue (masih bisa):
```bash
cd FunMeter/frontend
npm install  # (Vue dependencies)
npm run dev   # Vite dev server (port 5173)
```

### Cara Menggunakan Next.js (baru):
```bash
cd FunMeter/frontend
cp package-nextjs.json package.json
npm install  # Next.js dependencies
npm run dev  # Next.js dev server (port 3000)
```

## 🎯 Yang Masih Perlu Dikerjakan

### 1. Konversi Components (348 files)
Prioritas tinggi:
- Card, Dialog, Input, Table
- Form components
- Modal components
- Navigation components

### 2. Implementasi Halaman
- Attendance Fun Meter - Camera + WebSocket
- Attendance Page - Table data
- Fun Meter - Emotion detection
- Register Face - Face registration
- Admin pages - Full CRUD

### 3. UI Components (348 files)
Semua file di `src/components/ui/` perlu dikonversi

### 4. Composables → Hooks
- useWS → useWebSocket ✅ (done)
- useSetting → useSettings ✅ (done)
- useConfirmDialog → hook
- useAuth → useAuth (sudah di context)

### 5. WebSocket Integration
Setup fully functional WebSocket di halaman

### 6. Testing
Unit tests & integration tests

## 📊 Progress

- [x] Infrastructure (100%)
- [x] Context Providers (100%)
- [x] Utils (100%)
- [x] Pages Structure (100%)
- [ ] UI Components (1%)
- [ ] Page Implementation (30%)
- [ ] WebSocket (50%)
- [ ] Testing (0%)

## 🛠️ Next Steps

1. **Test current setup**
   ```bash
   npm run dev
   # Visit http://localhost:3000
   ```

2. **Convert components one by one**
   - Start dengan components paling sering dipakai
   - Follow pattern di `KONVERSI_LENGKAP.md`

3. **Implement pages**
   - Fun Meter page
   - Attendance page with table
   - Admin dashboard

4. **Test & Deploy**
   ```bash
   npm run build
   npm start
   ```

## 💡 Tips

- Gunakan `'use client'` untuk components yang perlu interactivity
- Keep server components bila memungkinkan
- Test after setiap conversion
- Backup sebelum major changes

---

**Estimasi Waktu Sisa**: ~80-100 jam untuk konversi lengkap

**Kontak**: Tim development untuk bantuan lebih lanjut

