'use client'

import { CalendarDays } from 'lucide-react'
import { useStore } from '@/lib/store'
import { PostCard } from './post-card'
import { ViewHeader } from './view-header'
import { Avatar } from './avatar'

export function ProfileView({ handle }: { handle: string }) {
  const { getUserByHandle, posts, currentUser } = useStore()
  const user = getUserByHandle(handle)

  if (!user) {
    return (
      <div>
        <ViewHeader title="Profile" back />
        <p className="p-8 text-center text-muted-foreground">
          We couldn&apos;t find @{handle}.
        </p>
      </div>
    )
  }

  const userPosts = posts
    .filter((p) => p.authorId === user.id && p.parentId === null)
    .sort((a, b) => b.createdAt - a.createdAt)
  const replies = posts.filter(
    (p) => p.authorId === user.id && p.parentId !== null,
  )
  const totalLikes = posts
    .filter((p) => p.authorId === user.id)
    .reduce((sum, p) => sum + p.likedBy.length, 0)

  const isMe = currentUser?.id === user.id

  return (
    <div>
      <ViewHeader title={user.name} subtitle={`${userPosts.length} chirps`} back />

      {/* banner */}
      <div className="h-32 w-full bg-primary" style={{ backgroundColor: user.avatarColor }} />

      <div className="px-4 pb-4">
        <div className="-mt-10 flex items-end justify-between">
          <div className="rounded-full border-4 border-background">
            <Avatar user={user} size="lg" />
          </div>
          <button
            className="hover-pop mt-12 rounded-full border-2 border-foreground bg-card px-5 py-2 font-heading text-sm font-bold shadow-pop-sm"
            type="button"
          >
            {isMe ? 'Edit profile' : 'Follow'}
          </button>
        </div>

        <h2 className="mt-3 font-heading text-2xl font-bold">{user.name}</h2>
        <p className="text-muted-foreground">@{user.handle}</p>
        <p className="mt-2 leading-relaxed text-pretty">{user.bio}</p>

        <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
          <span className="flex items-center gap-1">
            <CalendarDays className="h-4 w-4" />
            Joined Chirp
          </span>
          <span>
            <span className="font-bold text-foreground">{userPosts.length}</span>{' '}
            Chirps
          </span>
          <span>
            <span className="font-bold text-foreground">{replies.length}</span>{' '}
            Replies
          </span>
          <span>
            <span className="font-bold text-foreground">{totalLikes}</span>{' '}
            Likes earned
          </span>
        </div>
      </div>

      <div className="border-t-2 border-foreground">
        {userPosts.length === 0 ? (
          <p className="px-4 py-10 text-center text-sm text-muted-foreground">
            No chirps yet.
          </p>
        ) : (
          userPosts.map((p) => <PostCard key={p.id} post={p} />)
        )}
      </div>
    </div>
  )
}
