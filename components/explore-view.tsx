'use client'

import { useMemo, useState } from 'react'
import { Search, TrendingUp, X } from 'lucide-react'
import { useStore } from '@/lib/store'
import { useNav } from '@/lib/nav'
import { trends } from '@/lib/seed'
import { PostCard } from './post-card'
import { Avatar } from './avatar'

export function ExploreView({ initialQuery = '' }: { initialQuery?: string }) {
  const { posts, users, getUser } = useStore()
  const { navigate } = useNav()
  const [query, setQuery] = useState(initialQuery)

  const q = query.trim().toLowerCase()

  const matchedPosts = useMemo(() => {
    if (!q) return []
    return posts
      .filter((p) => {
        const author = getUser(p.authorId)
        return (
          p.text.toLowerCase().includes(q) ||
          author?.name.toLowerCase().includes(q) ||
          author?.handle.toLowerCase().includes(q)
        )
      })
      .sort((a, b) => b.createdAt - a.createdAt)
  }, [q, posts, getUser])

  const matchedUsers = useMemo(() => {
    if (!q) return []
    return users.filter(
      (u) =>
        u.name.toLowerCase().includes(q) ||
        u.handle.toLowerCase().includes(q),
    )
  }, [q, users])

  return (
    <div>
      <div className="sticky top-0 z-20 border-b-2 border-foreground bg-background/85 px-4 py-3 backdrop-blur-md">
        <h1 className="mb-3 font-heading text-xl font-bold">Explore</h1>
        <div className="flex items-center gap-2 rounded-full border-2 border-foreground bg-card px-4 py-2.5 focus-within:ring-2 focus-within:ring-ring">
          <Search className="h-5 w-5 text-muted-foreground" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search chirps and people"
            className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground/70"
          />
          {query && (
            <button onClick={() => setQuery('')} aria-label="Clear search">
              <X className="h-4 w-4 text-muted-foreground" />
            </button>
          )}
        </div>
      </div>

      {!q ? (
        <div className="px-4 py-4">
          <div className="rounded-3xl border-2 border-foreground bg-card shadow-pop">
            <div className="flex items-center gap-2 border-b-2 border-foreground px-4 py-3">
              <TrendingUp className="h-5 w-5 text-accent" />
              <h2 className="font-heading text-lg font-bold">
                Trending now
              </h2>
            </div>
            <ul>
              {trends.map((t, i) => (
                <li key={t.tag}>
                  <button
                    onClick={() => setQuery(t.tag.replace('#', ''))}
                    className="flex w-full flex-col items-start border-b-2 border-foreground/10 px-4 py-3 text-left transition-colors last:border-b-0 hover:bg-muted/40"
                  >
                    <span className="text-xs text-muted-foreground">
                      {i + 1} · {t.topic}
                    </span>
                    <span className="font-heading text-base font-bold">
                      {t.tag}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {t.posts}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <h2 className="mb-2 mt-6 font-heading text-lg font-bold">
            Who to follow
          </h2>
          <div className="flex flex-col gap-2">
            {users.slice(0, 4).map((u) => (
              <button
                key={u.id}
                onClick={() => navigate({ name: 'profile', handle: u.handle })}
                className="hover-pop flex items-center gap-3 rounded-2xl border-2 border-foreground bg-card px-3 py-3 text-left"
              >
                <Avatar user={u} />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-heading font-bold">{u.name}</p>
                  <p className="truncate text-sm text-muted-foreground">
                    @{u.handle}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div>
          {matchedUsers.length > 0 && (
            <div className="border-b-2 border-foreground">
              <p className="px-4 pt-3 text-xs font-bold uppercase tracking-wide text-muted-foreground">
                People
              </p>
              {matchedUsers.map((u) => (
                <button
                  key={u.id}
                  onClick={() =>
                    navigate({ name: 'profile', handle: u.handle })
                  }
                  className="flex w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-muted/40"
                >
                  <Avatar user={u} />
                  <div className="min-w-0">
                    <p className="truncate font-heading font-bold">{u.name}</p>
                    <p className="truncate text-sm text-muted-foreground">
                      @{u.handle} · {u.bio}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          )}

          {matchedPosts.length > 0 ? (
            <>
              <p className="px-4 pt-3 text-xs font-bold uppercase tracking-wide text-muted-foreground">
                Chirps
              </p>
              {matchedPosts.map((p) => (
                <PostCard key={p.id} post={p} />
              ))}
            </>
          ) : (
            matchedUsers.length === 0 && (
              <p className="px-4 py-12 text-center text-sm text-muted-foreground">
                No results for{' '}
                <span className="font-semibold text-foreground">
                  &ldquo;{query}&rdquo;
                </span>
                . Try something else.
              </p>
            )
          )}
        </div>
      )}
    </div>
  )
}
