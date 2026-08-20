'use client'

import { useState, useRef } from 'react'
import { Home, Search, User, ArrowUp, Plus } from 'lucide-react'
import { useStore } from '@/lib/store'
import { NavContext, type View } from '@/lib/nav'
import { Sidebar } from './sidebar'
import { RightRail } from './right-rail'
import { HomeFeed } from './home-feed'
import { ExploreView } from './explore-view'
import { ThreadView } from './thread-view'
import { ProfileView } from './profile-view'
import { ComposeModal } from './compose-modal'
import { cn } from '@/lib/utils'

export function AppShell() {
  const { currentUser } = useStore()
  const [view, setView] = useState<View>({ name: 'home' })
  const [composing, setComposing] = useState(false)
  const historyRef = useRef<View[]>([])

  function navigate(next: View) {
    historyRef.current = [...historyRef.current, view]
    setView(next)
    window.scrollTo({ top: 0 })
  }

  function goBack() {
    const prev = historyRef.current.pop()
    if (prev) {
      setView(prev)
      window.scrollTo({ top: 0 })
    } else {
      setView({ name: 'home' })
      window.scrollTo({ top: 0 })
    }
  }

  const canGoBack = historyRef.current.length > 0

  return (
    <NavContext.Provider value={{ view, navigate, goBack, canGoBack }}>
      <div className="mx-auto flex min-h-dvh w-full max-w-7xl">
        <Sidebar onCompose={() => setComposing(true)} />

        <main className="min-h-dvh w-full flex-1 border-x-2 border-foreground pb-20 sm:pb-0">
          {view.name === 'home' && <HomeFeed />}
          {view.name === 'explore' && (
            <ExploreView initialQuery={view.query} key={view.query ?? 'explore'} />
          )}
          {view.name === 'thread' && <ThreadView postId={view.postId} />}
          {view.name === 'profile' && <ProfileView handle={view.handle} />}
        </main>

        <RightRail />
      </div>

      {/* Mobile bottom nav */}
      <nav className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-around border-t-2 border-foreground bg-background px-2 py-2 sm:hidden">
        <MobileTab
          active={view.name === 'home'}
          icon={Home}
          label="Home"
          onClick={() => navigate({ name: 'home' })}
        />
        <MobileTab
          active={view.name === 'explore'}
          icon={Search}
          label="Explore"
          onClick={() => navigate({ name: 'explore' })}
        />
        <button
          onClick={() => setComposing(true)}
          className="hover-pop flex h-12 w-12 items-center justify-center rounded-full border-2 border-foreground bg-accent text-accent-foreground shadow-pop-sm"
          aria-label="New chirp"
        >
          <Plus className="h-6 w-6" />
        </button>
        <MobileTab
          active={view.name === 'profile'}
          icon={User}
          label="Profile"
          onClick={() =>
            currentUser &&
            navigate({ name: 'profile', handle: currentUser.handle })
          }
        />
        <MobileTab
          active={false}
          icon={ArrowUp}
          label="Top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        />
      </nav>

      {composing && <ComposeModal onClose={() => setComposing(false)} />}
    </NavContext.Provider>
  )
}

function MobileTab({
  active,
  icon: Icon,
  label,
  onClick,
}: {
  active: boolean
  icon: typeof Home
  label: string
  onClick: () => void
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'flex flex-col items-center gap-0.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors',
        active ? 'text-primary' : 'text-muted-foreground',
      )}
    >
      <Icon className="h-5 w-5" />
      {label}
    </button>
  )
}
