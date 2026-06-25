'use client'

import { useState } from 'react'
import { Feather, Sparkles, MessageCircle, Search } from 'lucide-react'
import { useStore } from '@/lib/store'
import { cn } from '@/lib/utils'

export function AuthScreen() {
  const { signup, login } = useStore()
  const [mode, setMode] = useState<'signup' | 'login'>('signup')
  const [name, setName] = useState('')
  const [handle, setHandle] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    const res =
      mode === 'signup'
        ? signup({ name, handle, password })
        : login({ handle, password })
    if (!res.ok) setError(res.error ?? 'Something went wrong.')
  }

  return (
    <div className="flex min-h-dvh flex-col lg:flex-row">
      {/* Brand panel */}
      <section className="relative flex flex-col justify-between overflow-hidden bg-zinc-950 px-6 py-10 text-zinc-100 lg:w-1/2 lg:px-14 lg:py-14">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-zinc-700 bg-zinc-900">
            <Feather className="h-6 w-6 text-primary" />
          </div>
          <span className="font-heading text-2xl font-bold text-zinc-50">
            Chirp
          </span>
        </div>

        <div className="py-10">
          <h1 className="font-heading text-5xl font-bold leading-[0.95] text-balance text-zinc-50 sm:text-6xl lg:text-7xl">
            Say it
            <br />
            louder.
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-zinc-400">
            The bold, playful place to post your thoughts, jump into threads,
            and explore what the whole world is buzzing about.
          </p>

          <ul className="mt-8 flex flex-wrap gap-3">
            {[
              { icon: Sparkles, label: 'Post anything' },
              { icon: MessageCircle, label: 'Reply in threads' },
              { icon: Search, label: 'Explore trends' },
            ].map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="flex items-center gap-2 rounded-full border border-zinc-700 bg-zinc-900/60 px-4 py-2 text-sm font-semibold text-zinc-300"
              >
                <Icon className="h-4 w-4 text-primary" />
                {label}
              </li>
            ))}
          </ul>
        </div>

        <p className="text-sm text-zinc-500">
          Demo app — accounts live only in your browser.
        </p>

        {/* playful decorative shapes */}
        <div
          className="pointer-events-none absolute -right-16 top-16 h-48 w-48 rounded-full border border-zinc-800"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-primary/20 blur-3xl"
          aria-hidden="true"
        />
      </section>

      {/* Form panel */}
      <section className="flex flex-1 items-center justify-center bg-zinc-950 px-6 py-12 text-zinc-100">
        <div className="w-full max-w-md animate-pop-in rounded-3xl border-2 border-zinc-700 bg-zinc-900 p-7 shadow-pop-lg sm:p-9">
          <div className="mb-6 flex rounded-full border-2 border-zinc-700 p-1">
            {(['signup', 'login'] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => {
                  setMode(m)
                  setError(null)
                }}
                className={cn(
                  'flex-1 rounded-full px-4 py-2 text-sm font-bold transition-colors',
                  mode === m
                    ? 'bg-zinc-100 text-zinc-950'
                    : 'text-zinc-400 hover:text-zinc-100',
                )}
              >
                {m === 'signup' ? 'Create account' : 'Log in'}
              </button>
            ))}
          </div>

          <h2 className="font-heading text-2xl font-bold text-zinc-50">
            {mode === 'signup' ? 'Join the flock' : 'Welcome back'}
          </h2>
          <p className="mt-1 text-sm text-zinc-400">
            {mode === 'signup'
              ? 'Pick a handle and start chirping in seconds.'
              : 'Log in with your handle and password.'}
          </p>

          <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
            {mode === 'signup' && (
              <Field
                label="Display name"
                value={name}
                onChange={setName}
                placeholder="abhi"
                autoFocus
              />
            )}
            <Field
              label="Handle"
              value={handle}
              onChange={setHandle}
              placeholder="abhi"
              prefix="@"
            />
            <Field
              label="Password"
              value={password}
              onChange={setPassword}
              placeholder="••••••••"
              type="password"
            />

            {error && (
              <p
                role="alert"
                className="rounded-xl border-2 border-destructive bg-destructive/15 px-3 py-2 text-sm font-medium text-red-300"
              >
                {error}
              </p>
            )}

            <button
              type="submit"
              className="hover-pop mt-1 rounded-full border-2 border-foreground bg-primary px-6 py-3 font-heading text-base font-bold text-primary-foreground shadow-pop"
            >
              {mode === 'signup' ? 'Create my account' : 'Log in'}
            </button>
          </form>

          {mode === 'login' && (
            <p className="mt-5 rounded-xl bg-zinc-800 px-3 py-2 text-center text-xs text-zinc-400">
              Try the seeded demo account:{' '}
              <span className="font-semibold text-zinc-100">@abhi</span>
              {' · '}
              <span className="font-semibold text-zinc-100">2334</span>
            </p>
          )}
        </div>
      </section>
    </div>
  )
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  type = 'text',
  prefix,
  autoFocus,
}: {
  label: string
  value: string
  onChange: (v: string) => void
  placeholder?: string
  type?: string
  prefix?: string
  autoFocus?: boolean
}) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-sm font-bold text-zinc-300">{label}</span>
      <div className="flex items-center rounded-xl border border-zinc-700 bg-zinc-800/60 transition-colors focus-within:border-zinc-500 focus-within:bg-zinc-800">
        {prefix && (
          <span className="pl-3 font-semibold text-zinc-500">{prefix}</span>
        )}
        <input
          type={type}
          value={value}
          autoFocus={autoFocus}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full rounded-xl bg-transparent px-3 py-2.5 text-sm text-zinc-100 outline-none placeholder:text-zinc-500"
        />
      </div>
    </label>
  )
}
