"use client"

import { BookOpen } from 'lucide-react'
import { cn } from "@/lib/utils"

type Size = "sm" | "md" | "lg" | "xl"

export interface BrandLogoProps {
  size?: Size
  withIcon?: boolean
  className?: string
  asLink?: boolean
  href?: string
  label?: string // override text label if needed
}

/**
 * BrandLogo renders the "Book versi" wordmark with an optional Book icon.
 * Uses gradient text for the brand name.
 */
export function BrandLogo({
  size = "md",
  withIcon = true,
  className,
  asLink = false,
  href = "/",
  label = "Book versi",
}: BrandLogoProps) {
  const fontSize = {
    sm: "text-base",
    md: "text-xl",
    lg: "text-2xl",
    xl: "text-3xl",
  }[size]

  const iconSize = {
    sm: 18,
    md: 22,
    lg: 26,
    xl: 32,
  }[size]

  const content = (
    <span className={cn("inline-flex items-center gap-2 select-none", className)}>
      {withIcon && (
        <span className="relative inline-flex items-center justify-center">
          <span className="absolute inset-0 rounded-md bg-gradient-to-br from-purple-600 to-pink-500 opacity-20"></span>
          <BookOpen
            className="relative text-purple-600"
            aria-hidden="true"
            width={iconSize}
            height={iconSize}
          />
          <span className="sr-only">{label}</span>
        </span>
      )}
      <span
        className={cn(
          "font-bold tracking-tight bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent",
          fontSize
        )}
        aria-label={label}
      >
        {label}
      </span>
    </span>
  )

  if (asLink) {
    return (
      <a href={href} className="inline-flex items-center" aria-label={label}>
        {content}
      </a>
    )
  }

  return content
}

export default BrandLogo
