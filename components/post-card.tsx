'use client'

import { useState } from 'react'
import { Heart, MessageCircle, Repeat2, Share } from 'lucide-react'
import { useStore } from '@/lib/store'
import { useNav } from '@/lib/nav'
import { timeAgo, compactNumber } from '@/lib/format'
import { Avatar } from './avatar'
import { cn } from '@/lib/utils'
import type { Post } from '@/lib/types'

export function PostCard({
  post,
  detail = false,
}: {
  post: Post
  detail?: boolean
}) {
  const { currentUser, getUser, toggleLike, toggleRepost, replyCount } =
    useStore()
  const { navigate } = useNav()
  const author = getUser(post.authorId)
  const [burst, setBurst] = useState(false)

  if (!author) return null

  const liked = currentUser ? post.likedBy.includes(currentUser.id) : false
  const reposted = currentUser
    ? post.repostedBy.includes(currentUser.id)
    : false
  const replies = replyCount(post.id)

  function openProfile(e: React.MouseEvent) {
    e.stopPropagation()
    navigate({ name: 'profile', handle: author!.handle })
  }

  function openThread() {
    if (!detail) navigate({ name: 'thread', postId: post.id })
  }

  function onLike(e: React.MouseEvent) {
    e.stopPropagation()
    if (!liked) {
      setBurst(true)
      setTimeout(() => setBurst(false), 350)
    }
    toggleLike(post.id)
  }

  return (
    <article
      onClick={openThread}
      className={cn(
        'flex gap-3 border-b-2 border-foreground bg-card px-4 py-4 transition-colors',
        !detail && 'cursor-pointer hover:bg-muted/40',
        detail && 'flex-col',
      )}
    >
      <div className={cn('flex gap-3', detail && 'items-center')}>
        <button onClick={openProfile} className="shrink-0">
          <Avatar user={author} size={detail ? 'md' : 'md'} />
        </button>
        <div className="flex flex-col">
          <button
            onClick={openProfile}
            className="text-left font-heading font-bold leading-tight hover:underline"
          >
            {author.name}
          </button>
          <span className="text-sm text-muted-foreground">
            @{author.handle}
            {!detail && (
              <>
                {' · '}
                <span>{timeAgo(post.createdAt)}</span>
              </>
            )}
          </span>
        </div>
      </div>

      <div className={cn(!detail && 'flex-1', detail && 'mt-1')}>
        {post.text && (
          <p
            className={cn(
              'whitespace-pre-wrap break-words text-pretty',
              detail ? 'mt-2 text-xl leading-relaxed' : 'leading-relaxed',
            )}
          >
            {post.text}
          </p>
        )}

        {post.image && (
          <div className="mt-3 overflow-hidden rounded-2xl border-2 border-foreground">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={post.image || '/placeholder.svg'}
              alt="Post attachment"
              className="w-full"
            />
          </div>
        )}

        {detail && (
          <p className="mt-3 text-sm text-muted-foreground">
            {new Date(post.createdAt).toLocaleString(undefined, {
              hour: 'numeric',
              minute: '2-digit',
              month: 'short',
              day: 'numeric',
              year: 'numeric',
            })}
          </p>
        )}

        <div
          className={cn(
            'mt-3 flex items-center justify-between',
            detail && 'border-t-2 border-foreground pt-3',
          )}
        >
          <Action
            icon={MessageCircle}
            label={replies ? compactNumber(replies) : ''}
            onClick={(e) => {
              e.stopPropagation()
              navigate({ name: 'thread', postId: post.id })
            }}
            className="hover:text-primary"
          />
          <Action
            icon={Repeat2}
            label={post.repostedBy.length ? compactNumber(post.repostedBy.length) : ''}
            active={reposted}
            onClick={(e) => {
              e.stopPropagation()
              toggleRepost(post.id)
            }}
            className="hover:text-repost"
            activeClass="text-repost"
          />
          <Action
            icon={Heart}
            label={post.likedBy.length ? compactNumber(post.likedBy.length) : ''}
            active={liked}
            onClick={onLike}
            className="hover:text-like"
            activeClass="text-like"
            filled={liked}
            burst={burst}
          />
          <Action
            icon={Share}
            onClick={(e) => e.stopPropagation()}
            className="hover:text-primary"
          />
        </div>
      </div>
    </article>
  )
}

function Action({
  icon: Icon,
  label,
  onClick,
  active,
  className,
  activeClass,
  filled,
  burst,
}: {
  icon: typeof Heart
  label?: string
  onClick: (e: React.MouseEvent) => void
  active?: boolean
  className?: string
  activeClass?: string
  filled?: boolean
  burst?: boolean
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'group flex items-center gap-1.5 text-sm font-semibold text-muted-foreground transition-colors',
        active && activeClass,
        className,
      )}
    >
      <span className="rounded-full p-2 transition-colors group-hover:bg-current/10">
        <Icon
          className={cn('h-[18px] w-[18px]', burst && 'animate-heart')}
          fill={filled ? 'currentColor' : 'none'}
        />
      </span>
      {label ? <span className="tabular-nums">{label}</span> : null}
    </button>
  )
}
