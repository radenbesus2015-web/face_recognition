'use client'

import * as React from "react"
import { usePathname } from "next/navigation"
import AppSidebar from "./AppSidebar"
import HeaderBar from "./HeaderBar"
import { cn } from "@/lib/utils"

interface NavItem {
  name?: string
  to: string
  icon?: string
  labelKey?: string
  labelFallback?: string
}

const navItems: NavItem[] = [
  {
    name: "home",
    to: "/",
    icon: "ti-home",
    labelKey: "nav.home",
    labelFallback: "Beranda",
  },
  {
    name: "attendance",
    to: "/attendance",
    icon: "ti-id-badge-2",
    labelKey: "nav.attendance",
    labelFallback: "Absensi",
  },
  {
    name: "funMeter",
    to: "/fun-meter",
    icon: "ti-mood-smile-beam",
    labelKey: "nav.funMeter",
    labelFallback: "Fun Meter",
  },
  {
    name: "attendanceFunMeter",
    to: "/attendance-fun-meter",
    icon: "ti-device-camera-phone",
    labelKey: "nav.attendanceFunMeter",
    labelFallback: "Absensi Fun Meter",
  },
  {
    name: "registerFace",
    to: "/register-face",
    icon: "ti-user-plus",
    labelKey: "nav.registerFace",
    labelFallback: "Daftar Wajah",
  },
  // Admin items
  {
    name: "adminDashboard",
    to: "/admin/dashboard",
    icon: "ti-layout-dashboard",
    labelKey: "nav.adminDashboard",
    labelFallback: "Dashboard",
  },
  {
    name: "adminRegisterDb",
    to: "/admin/list-members",
    icon: "ti-database-plus",
    labelKey: "nav.adminRegisterDb",
    labelFallback: "Daftar Anggota",
  },
  {
    name: "adminSchedule",
    to: "/admin/schedule",
    icon: "ti-clock",
    labelKey: "nav.adminSchedule",
    labelFallback: "Jadwal",
  },
  {
    name: "adminAttendance",
    to: "/admin/attendance",
    icon: "ti-clipboard-list",
    labelKey: "nav.adminAttendance",
    labelFallback: "Data Absensi",
  },
  {
    name: "adminAttendanceSummary",
    to: "/admin/attendance-summary",
    icon: "ti-chart-bar",
    labelKey: "nav.adminAttendanceSummary",
    labelFallback: "Ringkasan Absensi",
  },
  {
    name: "adminUsers",
    to: "/admin/users",
    icon: "ti-users-group",
    labelKey: "nav.adminUsers",
    labelFallback: "Manajemen Pengguna",
  },
  {
    name: "adminConfig",
    to: "/admin/config",
    icon: "ti-adjustments-horizontal",
    labelKey: "nav.adminConfig",
    labelFallback: "Konfigurasi Sistem",
  },
]

interface AppLayoutProps {
  children: React.ReactNode
}

export function AppLayout({ children }: AppLayoutProps) {
  const pathname = usePathname()
  const [sidebarOpen, setSidebarOpen] = React.useState(false)
  const [sidebarCollapsed, setSidebarCollapsed] = React.useState(false)
  const [headerHeight, setHeaderHeight] = React.useState(64)

  React.useEffect(() => {
    const saved = localStorage.getItem('app-sidebar-collapsed')
    if (saved != null) setSidebarCollapsed(saved === '1')
  }, [])

  const toggleCollapsed = React.useCallback(() => {
    setSidebarCollapsed((v) => {
      const next = !v
      localStorage.setItem('app-sidebar-collapsed', next ? '1' : '0')
      return next
    })
  }, [])

  // Tampilkan chrome (sidebar + header) untuk semua halaman, termasuk attendance-fun-meter

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      {/* Sidebar */}
      <div className="hidden lg:flex lg:flex-col">
        <AppSidebar navItems={navItems} collapsed={sidebarCollapsed} />
      </div>

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="fixed inset-0 bg-black/50" onClick={() => setSidebarOpen(false)} />
          <div className="fixed left-0 top-0 h-full w-64">
            <AppSidebar navItems={navItems} />
          </div>
        </div>
      )}

      {/* Main content */}
      <div className="flex flex-1 min-w-0 flex-col">
        <HeaderBar
          hidden={false}
          left={0}
          transStyle={{}}
        >
          <button
            onClick={() => setSidebarOpen(true)}
            className="inline-flex items-center justify-center rounded-md p-2 hover:bg-accent hover:text-accent-foreground lg:hidden"
          >
            <span className="sr-only">Open sidebar</span>
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          <button
            onClick={toggleCollapsed}
            className="ml-2 hidden lg:inline-flex items-center justify-center rounded-md p-2 hover:bg-accent hover:text-accent-foreground"
            title={sidebarCollapsed ? 'Tampilkan Sidebar' : 'Sembunyikan Sidebar'}
          >
            <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 6h18M3 12h18M3 18h18" />
            </svg>
          </button>
        </HeaderBar>

        <main className="flex-1 w-full overflow-auto">
          <div className="w-full px-4 py-4 sm:px-6 lg:px-10">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}

export default AppLayout
