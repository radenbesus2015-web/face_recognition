'use client'

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"

interface RouterMenuButtonProps {
  to: string
  tooltip?: string
  exact?: boolean
  children: React.ReactNode
}

export function RouterMenuButton({ to, tooltip, exact = true, children }: RouterMenuButtonProps) {
  const pathname = usePathname()
  const isActive = exact ? pathname === to : pathname.startsWith(to)

  return (
    <Link
      href={to}
      className={cn(
        "flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground",
        isActive && "bg-accent text-accent-foreground"
      )}
      title={tooltip}
      aria-current={isActive ? "page" : undefined}
    >
      {children}
    </Link>
  )
}

export default RouterMenuButton
