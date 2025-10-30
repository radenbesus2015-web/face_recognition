# Status Migrasi Vue → Next.js

## ⚠️ PENTING: Tugas Migrasi Sangat Besar

Aplikasi ini memiliki **348 komponen Vue** yang perlu dikonversi ke Next.js. Ini bukan tugas sederhana.

## Status Saat Ini (Partial Migration)

### ✅ Yang Sudah Dilakukan

1. **Setup Next.js Infrastructure**
   - `package-nextjs.json` - Dependencies untuk Next.js
   - `next.config.js`, `tsconfig.json`, `tailwind.config.js`
   - `postcss.config.js`

2. **App Directory Structure**
   - `app/layout.tsx` - Root layout dengan font
   - `app/globals.css` - Global styles & theme
   - `app/page.tsx` - Basic home page

3. **Utils Conversion**
   - ✅ `src/utils/api.ts` - HTTP client (axios)
   - ✅ `src/utils/format.ts` - Formatting functions
   - ✅ `src/lib/config.ts` - Configuration

4. **Context Providers**
   - ✅ `src/contexts/ThemeProvider.tsx` - Dark/Light theme
   - ✅ `src/contexts/AuthContext.tsx` - Authentication

### ⏳ Yang Masih Perlu Dilakukan

1. **Utilities Lainnya** (~10 files)
   - `src/utils/ws.js` → WebSocket/Socket.IO
   - `src/utils/toast.js` → Toast notifications (Sonner)
   - `src/utils/canvas.js`
   - `src/utils/video.js`
   - `src/utils/recognition.js`
   - dll

2. **i18n System** (~5 files)
   - Convert i18n composable ke React hook
   - Setup translation provider

3. **Settings Context** (~1 file)
   - Settings management dengan localStorage

4. **UI Components** (348 files!)
   - Semua file di `src/components/ui/` perlu dikonversi
   - Button, Card, Dialog, Table, Form, dll

5. **Core Components** (~10 files)
   - AppSidebar
   - HeaderBar
   - Icon
   - RouterMenuButton
   - GlobalConfirm

6. **Modals** (~5 files)
   - AuthModal
   - SettingsModal
   - CameraUploadModal
   - dll

7. **Pages - Default** (7 files)
   - AttendanceFunMeter.vue
   - AttendancePage.vue
   - FunMeterPage.vue
   - RegisterFacePage.vue
   - HomePage.vue
   - dll

8. **Pages - Admin** (7 files)
   - AdminDashboardPage.vue
   - AdminAttendancePage.vue
   - AdminUsersPage.vue
   - AdminConfigPage.vue
   - dll

9. **Routing & Navigation**
   - Setup Next.js App Router
   - Middleware untuk authentication
   - Route guards

10. **WebSocket Integration**
    - Convert Vue composable to React hook
    - Setup Socket.IO connection

## Estimasi Waktu Komplit

| Task | Estimasi |
|------|----------|
| Utils (sisa) | 3-4 jam |
| Contexts | 2-3 jam |
| Settings System | 2-3 jam |
| UI Components (348 files) | 40-60 jam |
| Core Components | 5-8 jam |
| Modals | 5-8 jam |
| Default Pages | 8-12 jam |
| Admin Pages | 8-12 jam |
| Routing & Auth | 5-8 jam |
| WebSocket | 3-5 jam |
| Testing & Debugging | 10-15 jam |
| **TOTAL** | **~90-130 jam** |

## Rekomendasi

### Opsi 1: Migrasi Parsial (Disarankan)
- Setup infrastructure Next.js ✅ (sudah)
- Migrasi halaman utama terlebih dahulu (AttendanceFunMeter)
- Migrasi admin pages critical
- Convert utilities yang dipakai

**Estimasi: 20-30 jam**

### Opsi 2: Migrasi Lengkap
- Convert SEMUA 348 komponen
- Full testing semua fitur
- Deploy dan production-ready

**Estimasi: 90-130 jam**

### Opsi 3: Hybrid Approach
- Keep Vue untuk beberapa komponen lama
- New features menggunakan Next.js
- Migrasi bertahap seiring waktu

## Cara Melanjutkan

Untuk melanjutkan migrasi:

1. **Setup Environment**
```bash
cd FunMeter/frontend
cp package-nextjs.json package.json
npm install
```

2. **Start Development Server**
```bash
npm run dev
```

3. **Lanjutkan Konversi**
- Ikuti pattern di `MIGRATION_GUIDE.md`
- Convert satu section per satu
- Test setelah setiap conversion

4. **Atau Gunakan Pendekatan Alternatif**
- Migrasi hanya halaman critical
- Keep Vue untuk legacy components
- Gradual migration

## File Konflik

Saat ini ada **DUA VERSI** di `frontend/`:
- **Original**: Vue 3 dengan Vite (existing)
- **Migrasi**: Next.js (baru)

Untuk deploy, pilih salah satu:
- Keep Vue (tidak ada masalah)
- Migrate ke Next.js (work in progress)
- Build keduanya side-by-side

## Pilihan User

Silakan pilih bagaimana melanjutkan:
1. Lanjutkan migrasi lengkap (butuh waktu lama)
2. Fokus pada halaman tertentu saja
3. Setup partial yang sudah siap digunakan
4. Revert perubahan dan keep Vue

