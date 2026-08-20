'use client'

import { useState } from 'react'
import { Search, ArrowRight } from 'lucide-react'
import { useNav } from '@/lib/nav'
import { useStore } from '@/lib/store'
import { trends } from '@/lib/seed'
import { Avatar } from './avatar'

export function RightRail() {
  const { navigate } = useNav()
  const { users } = useStore()
  const [q, setQ] = useState('')

  function handleSearch(e: React.FormEvent) {
    e.preventDefault()
    if (q.trim()) navigate({ name: 'explore', query: q.trim() })
  }

  return (
    <aside className="hidden w-80 shrink-0 flex-col gap-4 px-4 py-4 lg:flex">
      <form
        onSubmit={handleSearch}
        className="sticky top-4 flex items-center gap-2 rounded-full border-2 border-foreground bg-card px-4 py-2.5 focus-within:ring-2 focus-within:ring-ring"
      >
        <Search className="h-5 w-5 shrink-0 text-muted-foreground" />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search Chirp"
          aria-label="Search Chirp"
          className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground/70"
        />
        {q.trim() && (
          <button
            type="submit"
            aria-label="Submit search"
            className="shrink-0 rounded-full p-1 text-primary transition-colors hover:bg-primary/10"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        )}
      </form>

      <div className="rounded-3xl border-2 border-foreground bg-card shadow-pop">
        <h2 className="border-b-2 border-foreground px-4 py-3 font-heading text-lg font-bold">
          What&apos;s buzzing
        </h2>
        <ul>
          {trends.slice(0, 4).map((t) => (
            <li key={t.tag}>
              <button
                onClick={() =>
                  navigate({ name: 'explore', query: t.tag.replace('#', '') })
                }
                className="flex w-full flex-col items-start border-b-2 border-foreground/10 px-4 py-2.5 text-left transition-colors last:border-b-0 hover:bg-muted/40"
              >
                <span className="text-xs text-muted-foreground">
                  {t.topic}
                </span>
                <span className="font-heading font-bold">{t.tag}</span>
                <span className="text-xs text-muted-foreground">
                  {t.posts}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-3xl border-2 border-foreground bg-card shadow-pop">
        <h2 className="border-b-2 border-foreground px-4 py-3 font-heading text-lg font-bold">
          Who to follow
        </h2>
        <ul>
          {users.slice(0, 3).map((u) => (
            <li key={u.id}>
              <button
                onClick={() => navigate({ name: 'profile', handle: u.handle })}
                className="flex w-full items-center gap-3 border-b-2 border-foreground/10 px-4 py-3 text-left transition-colors last:border-b-0 hover:bg-muted/40"
              >
                <Avatar user={u} size="sm" />
                <div className="min-w-0">
                  <p className="truncate font-heading text-sm font-bold">
                    {u.name}
                  </p>
                  <p className="truncate text-xs text-muted-foreground">
                    @{u.handle}
                  </p>
                </div>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <p className="px-2 text-xs text-muted-foreground">
        Chirp is a demo app. Posts and accounts live only in your browser.
      </p>
    </aside>
  )
}
