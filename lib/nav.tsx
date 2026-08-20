'use client'

import { createContext, useContext, useCallback, useRef } from 'react'

export type View =
  | { name: 'home' }
  | { name: 'explore'; query?: string }
  | { name: 'thread'; postId: string }
  | { name: 'profile'; handle: string }

type NavValue = {
  view: View
  navigate: (view: View) => void
  goBack: () => void
  canGoBack: boolean
}

export const NavContext = createContext<NavValue | null>(null)

export function useNav() {
  const ctx = useContext(NavContext)
  if (!ctx) throw new Error('useNav must be used within NavContext')
  return ctx
}
