'use client'

import { useRef, useState } from 'react'
import { ImagePlus, Smile, X } from 'lucide-react'
import { useStore } from '@/lib/store'
import { Avatar } from './avatar'
import { cn } from '@/lib/utils'

const MAX = 280
const STOCK_IMAGES = [
  '/posts/neon-city.png',
  '/posts/corgi.png',
  '/posts/latte.png',
  '/posts/setup.png',
]

export function ComposeBox({
  parentId = null,
  placeholder = "What's buzzing?",
  compact = false,
  onPosted,
  autoFocus = false,
}: {
  parentId?: string | null
  placeholder?: string
  compact?: boolean
  onPosted?: () => void
  autoFocus?: boolean
}) {
  const { currentUser, addPost } = useStore()
  const [text, setText] = useState('')
  const [image, setImage] = useState<string | undefined>()
  const [showPicker, setShowPicker] = useState(false)
  const taRef = useRef<HTMLTextAreaElement>(null)

  if (!currentUser) return null

  const remaining = MAX - text.length
  const canPost = (text.trim().length > 0 || image) && remaining >= 0

  function submit() {
    if (!canPost) return
    addPost({ text, image, parentId })
    setText('')
    setImage(undefined)
    setShowPicker(false)
    onPosted?.()
  }

  return (
    <div
      className={cn(
        'flex gap-3 bg-card',
        !compact && 'border-b-2 border-foreground px-4 py-4',
      )}
    >
      <Avatar user={currentUser} />
      <div className="flex-1">
        <textarea
          ref={taRef}
          value={text}
          autoFocus={autoFocus}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') submit()
          }}
          placeholder={placeholder}
          rows={parentId ? 2 : 2}
          className="w-full resize-none bg-transparent font-heading text-lg leading-relaxed outline-none placeholder:text-muted-foreground/70"
        />

        {image && (
          <div className="relative mt-2 overflow-hidden rounded-2xl border-2 border-foreground">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={image} alt="Attached preview" className="w-full" />
            <button
              type="button"
              onClick={() => setImage(undefined)}
              className="absolute right-2 top-2 rounded-full border-2 border-foreground bg-background/90 p-1.5 hover-pop"
              aria-label="Remove image"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}

        {showPicker && (
          <div className="mt-2 grid grid-cols-4 gap-2 rounded-2xl border-2 border-foreground p-2">
            {STOCK_IMAGES.map((src) => (
              <button
                key={src}
                type="button"
                onClick={() => {
                  setImage(src)
                  setShowPicker(false)
                }}
                className="overflow-hidden rounded-lg border-2 border-foreground hover-pop"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={src || '/placeholder.svg'}
                  alt="Pick attachment"
                  className="aspect-square w-full object-cover"
                />
              </button>
            ))}
          </div>
        )}

        <div className="mt-2 flex items-center justify-between">
          <div className="flex items-center gap-1 text-primary">
            <button
              type="button"
              onClick={() => setShowPicker((v) => !v)}
              className="rounded-full p-2 transition-colors hover:bg-primary/10"
              aria-label="Add image"
            >
              <ImagePlus className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => setText((t) => t + ' ✨')}
              className="rounded-full p-2 transition-colors hover:bg-primary/10"
              aria-label="Add sparkle"
            >
              <Smile className="h-5 w-5" />
            </button>
          </div>

          <div className="flex items-center gap-3">
            {text.length > 0 && (
              <span
                className={cn(
                  'font-heading text-sm font-bold tabular-nums',
                  remaining < 0
                    ? 'text-destructive'
                    : remaining <= 20
                      ? 'text-accent'
                      : 'text-muted-foreground',
                )}
              >
                {remaining}
              </span>
            )}
            <button
              type="button"
              onClick={submit}
              disabled={!canPost}
              className="hover-pop rounded-full border-2 border-foreground bg-primary px-5 py-2 font-heading text-sm font-bold text-primary-foreground shadow-pop-sm disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none disabled:hover:translate-x-0 disabled:hover:translate-y-0"
            >
              {parentId ? 'Reply' : 'Chirp'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
