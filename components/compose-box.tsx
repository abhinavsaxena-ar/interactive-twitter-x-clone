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

/** Circular SVG progress ring for the character counter */
function CharRing({ length }: { length: number }) {
  const radius = 10
  const circumference = 2 * Math.PI * radius
  const remaining = MAX - length
  const pct = Math.min(length / MAX, 1)
  const offset = circumference * (1 - pct)

  const color =
    remaining < 0
      ? 'var(--color-destructive)'
      : remaining <= 20
        ? 'var(--color-accent)'
        : 'var(--color-primary)'

  if (length === 0) return null

  return (
    <div className="relative flex items-center justify-center" style={{ width: 28, height: 28 }}>
      <svg width="28" height="28" className="-rotate-90">
        <circle
          cx="14"
          cy="14"
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          className="text-muted/40"
        />
        <circle
          cx="14"
          cy="14"
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth="2.5"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset 0.1s ease, stroke 0.1s ease' }}
        />
      </svg>
      {remaining <= 20 && (
        <span
          className="absolute font-heading text-[9px] font-bold tabular-nums"
          style={{ color }}
        >
          {remaining}
        </span>
      )}
    </div>
  )
}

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
          rows={parentId ? 2 : 3}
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
            <CharRing length={text.length} />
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
