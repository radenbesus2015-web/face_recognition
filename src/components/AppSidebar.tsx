'use client'

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useI18n } from "@/contexts/I18nContext"
import { useAuth } from "@/contexts/AuthContext"
import Icon from "./Icon"
import RouterMenuButton from "./RouterMenuButton"
import { cn } from "@/lib/utils"

interface NavItem {
  name?: string
  to: string
  icon?: string
  labelKey?: string
  labelFallback?: string
}

interface AppSidebarProps {
  navItems?: NavItem[]
  collapsed?: boolean
}

function isExternalLink(url: string): boolean {
  return url.startsWith('http://') || url.startsWith('https://') || url.startsWith('//')
}

function getInitials(raw?: string): string {
  const name = String(raw || "")
    .replace(/_/g, " ") // underscore -> spasi
    .replace(/\s+/g, " ") // rapihin spasi ganda
    .trim()

  if (!name) return "??"

  const parts = name.split(" ").filter(Boolean)
  const first = (s: string) => s.charAt(0)?.toUpperCase() || ""

  // kalau ada >= 2 kata, ambil 2 huruf awal dari dua kata pertama
  if (parts.length >= 2) return first(parts[0]) + first(parts[1])

  // kalau 1 kata, ambil 1 huruf awal
  return first(parts[0])
}

function RenderIcon({ icon }: { icon?: string }) {
  if (!icon) return null
  return <Icon name={icon} className="h-6 w-6" />
}

export function AppSidebar({ navItems = [], collapsed = false }: AppSidebarProps) {
  const { t } = useI18n()
  const { user } = useAuth()

  const isAdmin = (item: NavItem) => String(item?.to || "").startsWith("/admin")
  const baseNav = navItems.filter((item) => !isAdmin(item))
  const adminNav = navItems.filter(isAdmin)

  const displayName = String(user?.username || user?.name || "").trim()
  const initials = getInitials(displayName)

  const ft = (path: string, fallback: string, values?: Record<string, string>) => 
    t(`aside.${path}`, fallback, values)

  return (
    <div className={cn("flex h-full flex-col border-r bg-background transition-all duration-300 ease-in-out", collapsed ? "w-16" : "w-64") }>
      {/* Header */}
      <div className={cn("flex h-16 items-center gap-2 px-4 transition-all duration-300 ease-in-out", collapsed && "justify-center px-0") }>
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
          <Icon name="ti-mood-check" className="text-xl" />
        </div>
        {!collapsed && (
          <div className="flex-1 text-left text-sm leading-tight transition-opacity duration-300 ease-in-out">
            <span className="truncate font-semibold">
              {ft("brand.title", "Absensi Wajah")}
            </span>
          </div>
        )}
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto">
        {/* Main Navigation */}
        {baseNav.length > 0 && (
          <div className="p-2">
            {!collapsed && (
              <div className="px-2 py-1 text-xs font-medium text-muted-foreground transition-opacity duration-300 ease-in-out">
                {ft("groups.main", "Menu Utama")}
              </div>
            )}
            <div className={cn("space-y-1", collapsed && "flex flex-col items-center gap-1 space-y-0") }>
              {baseNav.map((item) => (
                <div key={item.to}>
                  {!isExternalLink(item.to) ? (
                    <RouterMenuButton
                      to={item.to}
                      tooltip={t(item.labelKey || '', item.labelFallback || String(item.name || ''))}
                      exact={false}
                    >
                      <RenderIcon icon={item.icon} />
                      {!collapsed && (
                        <span className="truncate">
                          {t(item.labelKey || "", item.labelFallback || String(item.name || ""))}
                        </span>
                      )}
                    </RouterMenuButton>
                  ) : (
                    <a
                      href={item.to}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn("flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground", collapsed && "justify-center px-0")}
                    >
                      <RenderIcon icon={item.icon} />
                      {!collapsed && (
                        <span className="truncate">
                          {t(item.labelKey || "", item.labelFallback || String(item.name || ""))}
                        </span>
                      )}
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Admin Navigation */}
        {user?.is_admin && adminNav.length > 0 && (
          <div className="p-2">
            {!collapsed && (
              <div className="px-2 py-1 text-xs font-medium text-muted-foreground transition-opacity duration-300 ease-in-out">
                {ft("groups.admin", "Administrasi")}
              </div>
            )}
            <div className={cn("space-y-1", collapsed && "flex flex-col items-center gap-1 space-y-0") }>
              {adminNav.map((item) => {
                // Hide owner-only items if user is not owner
                if (item.to.includes('config') && !user?.is_owner) return null
                
                return (
                  <div key={item.to}>
                    {!isExternalLink(item.to) ? (
                      <RouterMenuButton
                        to={item.to}
                        tooltip={t(item.labelKey || '', item.labelFallback || String(item.name || ''))}
                        exact={false}
                      >
                        <RenderIcon icon={item.icon} />
                        {!collapsed && (
                          <span className="truncate">
                            {t(item.labelKey || "", item.labelFallback || String(item.name || ""))}
                          </span>
                        )}
                      </RouterMenuButton>
                    ) : (
                      <a
                        href={item.to}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={cn("flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground", collapsed && "justify-center px-0")}
                      >
                        <RenderIcon icon={item.icon} />
                        {!collapsed && (
                          <span className="truncate">
                            {t(item.labelKey || "", item.labelFallback || String(item.name || ""))}
                          </span>
                        )}
                      </a>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        )}
      </div>

      {/* User Info */}
      <div className="border-t p-4">
        <div className={cn("flex items-center gap-2", collapsed && "justify-center") }>
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-medium">
            {initials}
          </div>
          {!collapsed && (
            <div className="flex-1 min-w-0 transition-opacity duration-300 ease-in-out">
              <p className="truncate text-sm font-medium">{displayName || "User"}</p>
              <p className="truncate text-xs text-muted-foreground">
                {user?.is_owner ? "Owner" : user?.is_admin ? "Admin" : "User"}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default AppSidebar
