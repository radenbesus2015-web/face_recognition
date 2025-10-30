'use client'

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useI18n } from "@/contexts/I18nContext"
import Icon from "./Icon"
import { cn } from "@/lib/utils"

interface HeaderBarProps {
  hidden?: boolean
  left?: number
  transStyle?: React.CSSProperties
  children?: React.ReactNode
}

export function HeaderBar({ hidden = false, left = 0, transStyle, children }: HeaderBarProps) {
  const { t } = useI18n()
  const pathname = usePathname()
  const [height, setHeight] = React.useState(64)
  const headerRef = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    const measure = () => {
      const h = headerRef.current?.getBoundingClientRect()?.height
      if (h) setHeight(Math.round(h))
    }
    measure()
  }, [left])

  const headerClass = hidden ? "-translate-y-full opacity-0" : "translate-y-0 opacity-100"

  const crumb = pathname.startsWith("/admin") 
    ? t("header.breadcrumb.admin", "Admin")
    : t("header.breadcrumb.website", "Situs")

  const title = t("header.title.default", "Tanpa Judul")

  return (
    <div
      ref={headerRef}
      className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60 transition-all"
      style={{
        left: `${left}px`,
        right: '0px',
        ...transStyle
      }}
    >
      <div className={cn("flex h-14 items-center gap-2 px-3 sm:h-16 sm:px-4", headerClass)}>
        {/* Mobile trigger */}
        <div className="inline-flex lg:hidden">
          {children}
        </div>

        {/* Desktop trigger / custom slot kiri */}
        <div className="hidden items-center lg:flex">
          {children}
        </div>

        {/* Breadcrumb + Title */}
        <div className="min-w-0">
          <p className="text-[11px] uppercase tracking-widest text-muted-foreground">
            {crumb}
          </p>
          <h1 className="truncate text-base font-semibold sm:text-lg">
            {title}
          </h1>
        </div>

        {/* Actions */}
        <div className="ml-auto flex items-center gap-2">
          <Link
            href="/attendance-fun-meter"
            className="hidden sm:inline-flex items-center gap-2 rounded-md border px-2.5 py-1.5 text-xs font-medium hover:bg-accent hover:text-accent-foreground"
          >
            <Icon name="ti-radio" className="h-4 w-4" />
            <span>{t("header.actions.live", "Langsung")}</span>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default HeaderBar
