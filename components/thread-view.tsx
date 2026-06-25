'use client'

import { useStore } from '@/lib/store'
import { useNav } from '@/lib/nav'
import { PostCard } from './post-card'
import { ComposeBox } from './compose-box'
import { ViewHeader } from './view-header'
import { Avatar } from './avatar'

export function ThreadView({ postId }: { postId: string }) {
  const { posts, getReplies, getUser, currentUser } = useStore()
  const { navigate } = useNav()
  const post = posts.find((p) => p.id === postId)

  if (!post) {
    return (
      <div>
        <ViewHeader title="Post" back />
        <p className="p-8 text-center text-muted-foreground">
          This chirp flew away.
        </p>
      </div>
    )
  }

  const parent = post.parentId
    ? posts.find((p) => p.id === post.parentId)
    : null
  const parentAuthor = parent ? getUser(parent.authorId) : null
  const replies = getReplies(post.id)

  return (
    <div>
      <ViewHeader title="Thread" back />

      {parent && parentAuthor && (
        <button
          onClick={() => navigate({ name: 'thread', postId: parent.id })}
          className="block w-full text-left"
        >
          <div className="flex items-center gap-2 border-b-2 border-dashed border-foreground/40 bg-muted/30 px-4 py-2 text-sm text-muted-foreground hover:bg-muted/50">
            <Avatar user={parentAuthor} size="sm" />
            <span>
              Replying to a chirp by{' '}
              <span className="font-semibold text-foreground">
                @{parentAuthor.handle}
              </span>
            </span>
          </div>
        </button>
      )}

      <PostCard post={post} detail />

      {currentUser && (
        <div className="border-b-2 border-foreground px-4 py-3">
          <ComposeBox
            parentId={post.id}
            placeholder="Post your reply..."
            compact
          />
        </div>
      )}

      <div>
        {replies.length === 0 ? (
          <p className="px-4 py-10 text-center text-sm text-muted-foreground">
            No replies yet. Be the first to jump in.
          </p>
        ) : (
          replies.map((reply) => <PostCard key={reply.id} post={reply} />)
        )}
      </div>
    </div>
  )
}
