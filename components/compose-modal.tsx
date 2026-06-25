'use client'

import { useEffect } from 'react'
import { X } from 'lucide-react'
import { ComposeBox } from './compose-box'

export function ComposeModal({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-foreground/40 p-4 pt-16 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Compose a new chirp"
    >
      <div
        className="w-full max-w-xl animate-pop-in rounded-3xl border-2 border-foreground bg-card p-4 shadow-pop-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-2 flex items-center justify-between">
          <h2 className="font-heading text-lg font-bold">New chirp</h2>
          <button
            onClick={onClose}
            className="hover-pop rounded-full border-2 border-foreground bg-background p-1.5"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <ComposeBox compact autoFocus onPosted={onClose} />
      </div>
    </div>
  )
}
