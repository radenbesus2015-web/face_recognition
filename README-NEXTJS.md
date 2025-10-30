# Attendance FunMeter - Next.js Frontend

Aplikasi absensi dengan fun meter yang dibangun menggunakan Next.js 15, React 19, dan TypeScript.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm atau pnpm

### Installation

1. **Clone repository**
   ```bash
   git clone <repository-url>
   cd FunMeter/frontend
   ```

2. **Install dependencies**
   ```bash
   # Copy Next.js package.json
   cp package-nextjs.json package.json
   
   # Install dependencies
   npm install
   # atau
   pnpm install
   ```

3. **Setup environment**
   ```bash
   cp .env.example .env.local
   ```
   
   Edit `.env.local`:
   ```env
   NEXT_PUBLIC_API_BASE=http://localhost:8000
   NEXT_PUBLIC_WS_BASE=http://localhost:8000
   NEXT_PUBLIC_APP_NAME=Attendance FunMeter
   ```

4. **Run development server**
   ```bash
   npm run dev
   # atau
   pnpm dev
   ```

5. **Open browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
FunMeter/frontend/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   ├── globals.css        # Global styles
│   ├── attendance/        # Attendance pages
│   ├── fun-meter/         # Fun Meter pages
│   ├── register-face/     # Face registration
│   └── admin/             # Admin pages
├── src/
│   ├── components/        # React components
│   │   ├── ui/           # Reusable UI components
│   │   ├── modals/       # Modal components
│   │   └── AppLayout.tsx # Main layout component
│   ├── contexts/         # React contexts
│   │   ├── ThemeProvider.tsx
│   │   ├── AuthContext.tsx
│   │   ├── SettingsContext.tsx
│   │   └── I18nContext.tsx
│   ├── hooks/            # Custom hooks
│   │   ├── useWebSocket.ts
│   │   ├── useApi.ts
│   │   └── useSettings.ts
│   ├── lib/              # Utilities & configuration
│   │   ├── config.ts
│   │   └── utils.ts
│   └── utils/            # Helper functions
│       ├── api.ts
│       └── format.ts
├── public/               # Static assets
├── next.config.js        # Next.js configuration
├── tailwind.config.js    # Tailwind CSS configuration
├── tsconfig.json         # TypeScript configuration
└── package.json          # Dependencies
```

## 🛠️ Tech Stack

### Core
- **Next.js 15** - React framework dengan App Router
- **React 19** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS v4** - Styling

### UI Components
- **Radix UI** - Headless UI components
- **Lucide React** - Icons
- **Recharts** - Charts & visualizations
- **React Hook Form** - Form management
- **Zod** - Schema validation

### State Management
- **React Context API** - Global state
- **Custom Hooks** - Reusable logic

### HTTP & WebSocket
- **Axios** - HTTP client
- **Socket.io-client** - WebSocket client

### Development
- **ESLint** - Code linting
- **Prettier** - Code formatting
- **PostCSS** - CSS processing

## 🎨 Features

### Core Features
- ✅ **Authentication** - Login/logout dengan session management
- ✅ **Attendance System** - Sistem absensi dengan tabel data
- ✅ **Fun Meter** - Visualisasi data real-time
- ✅ **Admin Panel** - Dashboard dan manajemen sistem
- ✅ **Face Registration** - Registrasi wajah untuk absensi
- ✅ **Settings** - Konfigurasi aplikasi dan preferensi

### UI/UX Features
- ✅ **Dark/Light Mode** - Toggle tema dengan persistensi
- ✅ **Responsive Design** - Mobile-first approach
- ✅ **Toast Notifications** - Feedback untuk user actions
- ✅ **Loading States** - Loading indicators
- ✅ **Error Handling** - Graceful error handling
- ✅ **Internationalization** - Multi-language support

### Technical Features
- ✅ **TypeScript** - Full type safety
- ✅ **WebSocket Integration** - Real-time updates
- ✅ **API Integration** - RESTful API calls
- ✅ **Form Validation** - Client-side validation
- ✅ **Route Protection** - Middleware-based auth
- ✅ **SEO Optimized** - Meta tags dan structured data

## 🔧 Configuration

### Environment Variables

```env
# API Configuration
NEXT_PUBLIC_API_BASE=http://localhost:8000
NEXT_PUBLIC_WS_BASE=http://localhost:8000

# App Configuration
NEXT_PUBLIC_APP_NAME=Attendance FunMeter
NEXT_PUBLIC_APP_VERSION=1.0.0

# Feature Flags
NEXT_PUBLIC_ENABLE_WEBSOCKET=true
NEXT_PUBLIC_ENABLE_ANALYTICS=false
```

### Tailwind Configuration

Custom theme variables di `tailwind.config.js`:

```javascript
theme: {
  extend: {
    colors: {
      primary: "hsl(var(--primary))",
      secondary: "hsl(var(--secondary))",
      // ... more colors
    }
  }
}
```

## 📱 Pages & Routes

### Public Routes
- `/` - Home page
- `/attendance` - Attendance page
- `/fun-meter` - Fun Meter dashboard
- `/register-face` - Face registration

### Admin Routes (Protected)
- `/admin/dashboard` - Admin dashboard
- `/admin/users` - User management
- `/admin/config` - System configuration
- `/admin/attendance` - Attendance management
- `/admin/schedule` - Schedule management
- `/admin/list-members` - Member list
- `/admin/attendance-summary` - Attendance summary

## 🎯 Development

### Available Scripts

```bash
# Development
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint

# Type checking
npx tsc --noEmit     # Check TypeScript types
```

### Code Style

- **ESLint** untuk code linting
- **Prettier** untuk code formatting
- **TypeScript** strict mode
- **Conventional Commits** untuk commit messages

### Component Guidelines

1. **Functional Components** - Gunakan React functional components
2. **TypeScript** - Semua props harus di-typed
3. **Props Interface** - Definisikan interface untuk props
4. **Default Props** - Gunakan default parameters
5. **Error Boundaries** - Implementasi error boundaries

## 🚀 Deployment

### Vercel (Recommended)

1. **Connect repository** ke Vercel
2. **Set environment variables** di Vercel dashboard
3. **Deploy** otomatis dari main branch

### Docker

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

### Manual Deployment

```bash
# Build aplikasi
npm run build

# Start production server
npm start
```

## 🔍 Troubleshooting

### Common Issues

1. **Module not found**
   ```bash
   # Clear cache dan reinstall
   rm -rf node_modules package-lock.json
   npm install
   ```

2. **TypeScript errors**
   ```bash
   # Check types
   npx tsc --noEmit
   ```

3. **Build errors**
   ```bash
   # Check linting
   npm run lint
   ```

### Performance Issues

1. **Bundle size** - Gunakan `npm run build` untuk analisis
2. **Memory leaks** - Check WebSocket connections
3. **Slow renders** - Implementasi React.memo dan useMemo

## 📚 Documentation

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Radix UI Documentation](https://www.radix-ui.com)

## 🤝 Contributing

1. Fork repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

Jika ada pertanyaan atau masalah:

1. Check [Issues](../../issues) untuk masalah yang sudah dilaporkan
2. Create [New Issue](../../issues/new) untuk masalah baru
3. Contact maintainer untuk bantuan langsung

---

**Happy Coding! 🎉**