'use client'

import { ArrowLeft } from 'lucide-react'
import { useNav } from '@/lib/nav'

export function ViewHeader({
  title,
  subtitle,
  back,
}: {
  title: string
  subtitle?: string
  back?: boolean
}) {
  const { goBack, canGoBack, navigate } = useNav()
  return (
    <div className="sticky top-0 z-20 flex items-center gap-3 border-b-2 border-foreground bg-background/85 px-4 py-3 backdrop-blur-md">
      {back && (
        <button
          onClick={() => (canGoBack ? goBack() : navigate({ name: 'home' }))}
          className="hover-pop rounded-full border-2 border-foreground bg-card p-2"
          aria-label="Back"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>
      )}
      <div>
        <h1 className="font-heading text-xl font-bold leading-tight">
          {title}
        </h1>
        {subtitle && (
          <p className="text-xs text-muted-foreground">{subtitle}</p>
        )}
      </div>
    </div>
  )
}
