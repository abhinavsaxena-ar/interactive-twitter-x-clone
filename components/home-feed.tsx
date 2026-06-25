'use client'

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
      <div>
        {timeline.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  )
}
