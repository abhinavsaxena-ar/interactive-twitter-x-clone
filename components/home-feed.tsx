'use client'

import { Feather } from 'lucide-react'
import { useStore } from '@/lib/store'
import { ComposeBox } from './compose-box'
import { PostCard } from './post-card'
import { ViewHeader } from './view-header'

export function HomeFeed() {
  const { posts } = useStore()
  const timeline = posts
    .filter((p) => p.parentId === null)
    .sort((a, b) => b.createdAt - a.createdAt)

  return (
    <div>
      <ViewHeader title="Home" subtitle="Your latest buzz" />
      <ComposeBox />
      {timeline.length === 0 ? (
        <div className="flex flex-col items-center gap-3 px-8 py-16 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-foreground bg-muted">
            <Feather className="h-8 w-8 text-muted-foreground" />
          </div>
          <h2 className="font-heading text-xl font-bold">Nothing here yet</h2>
          <p className="max-w-xs text-sm text-muted-foreground">
            Be the first to chirp! Your thoughts, ideas, and moments live here.
          </p>
        </div>
      ) : (
        <div>
          {timeline.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </div>
  )
}
