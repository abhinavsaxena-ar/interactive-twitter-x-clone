'use client'

import { useEffect, useState } from 'react'
import { Feather, Home, Search, User, LogOut, PenLine, Sun, Moon } from 'lucide-react'
import { useStore } from '@/lib/store'
import { useNav, type View } from '@/lib/nav'
import { Avatar } from './avatar'
import { cn } from '@/lib/utils'

const navItems: { label: string; icon: typeof Home; match: View['name'] }[] = [
  { label: 'Home', icon: Home, match: 'home' },
  { label: 'Explore', icon: Search, match: 'explore' },
  { label: 'Profile', icon: User, match: 'profile' },
]

function useTheme() {
  const [dark, setDark] = useState(false)

  useEffect(() => {
    // Initialise from saved preference or system preference
    const saved = localStorage.getItem('chirp.theme')
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    const isDark = saved ? saved === 'dark' : prefersDark
    setDark(isDark)
    document.documentElement.classList.toggle('dark', isDark)
  }, [])

  function toggle() {
    setDark((prev) => {
      const next = !prev
      document.documentElement.classList.toggle('dark', next)
      localStorage.setItem('chirp.theme', next ? 'dark' : 'light')
      return next
    })
  }

  return { dark, toggle }
}

export function Sidebar({ onCompose }: { onCompose: () => void }) {
  const { currentUser, logout } = useStore()
  const { view, navigate } = useNav()
  const { dark, toggle } = useTheme()

  function go(match: View['name']) {
    if (match === 'home') navigate({ name: 'home' })
    else if (match === 'explore') navigate({ name: 'explore' })
    else if (match === 'profile' && currentUser)
      navigate({ name: 'profile', handle: currentUser.handle })
  }

  return (
    <aside className="sticky top-0 hidden h-dvh w-20 shrink-0 flex-col items-center gap-2 border-r-2 border-foreground bg-background px-2 py-4 sm:flex xl:w-64 xl:items-stretch xl:px-4">
      <button
        onClick={() => navigate({ name: 'home' })}
        className="mb-2 flex items-center gap-3 self-center rounded-2xl px-2 py-2 xl:self-start"
        aria-label="Chirp home"
      >
        <span className="flex h-11 w-11 items-center justify-center rounded-2xl border-2 border-foreground bg-primary">
          <Feather className="h-6 w-6 text-primary-foreground" />
        </span>
        <span className="hidden font-heading text-2xl font-bold xl:inline">
          Chirp
        </span>
      </button>

      <nav className="flex flex-col gap-1">
        {navItems.map(({ label, icon: Icon, match }) => {
          const active = view.name === match
          return (
            <button
              key={label}
              onClick={() => go(match)}
              className={cn(
                'flex items-center gap-4 rounded-full px-3 py-3 font-heading text-lg font-semibold transition-colors xl:px-4',
                active
                  ? 'bg-foreground text-background'
                  : 'hover:bg-muted',
              )}
            >
              <Icon className="h-6 w-6 shrink-0" />
              <span className="hidden xl:inline">{label}</span>
            </button>
          )
        })}
      </nav>

      <button
        onClick={onCompose}
        className="hover-pop mt-2 flex items-center justify-center gap-2 rounded-full border-2 border-foreground bg-accent px-3 py-3 font-heading font-bold text-accent-foreground shadow-pop xl:px-6"
      >
        <PenLine className="h-5 w-5 xl:hidden" />
        <span className="hidden xl:inline">New chirp</span>
      </button>

      <div className="mt-auto flex flex-col gap-2">
        {/* Dark/Light mode toggle */}
        <button
          onClick={toggle}
          title={dark ? 'Switch to light mode' : 'Switch to dark mode'}
          className="flex items-center gap-4 rounded-full px-3 py-2.5 text-muted-foreground transition-colors hover:bg-muted xl:px-4"
        >
          {dark ? (
            <Sun className="h-5 w-5 shrink-0" />
          ) : (
            <Moon className="h-5 w-5 shrink-0" />
          )}
          <span className="hidden text-sm font-semibold xl:inline">
            {dark ? 'Light mode' : 'Dark mode'}
          </span>
        </button>

        {currentUser && (
          <button
            onClick={() =>
              navigate({ name: 'profile', handle: currentUser.handle })
            }
            className="flex items-center gap-3 rounded-full p-2 transition-colors hover:bg-muted"
          >
            <Avatar user={currentUser} size="sm" />
            <div className="hidden min-w-0 text-left xl:block">
              <p className="truncate font-heading text-sm font-bold">
                {currentUser.name}
              </p>
              <p className="truncate text-xs text-muted-foreground">
                @{currentUser.handle}
              </p>
            </div>
          </button>
        )}
        <button
          onClick={logout}
          className="flex items-center gap-4 rounded-full px-3 py-2.5 text-muted-foreground transition-colors hover:bg-muted hover:text-destructive xl:px-4"
        >
          <LogOut className="h-5 w-5 shrink-0" />
          <span className="hidden text-sm font-semibold xl:inline">
            Log out
          </span>
        </button>
      </div>
    </aside>
  )
}
