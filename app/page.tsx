'use client'

import { StoreProvider, useStore } from '@/lib/store'
import { AuthScreen } from '@/components/auth-screen'
import { AppShell } from '@/components/app-shell'

function Gate() {
  const { ready, currentUser } = useStore()

  if (!ready) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-background">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-muted border-t-primary" />
      </div>
    )
  }

  return currentUser ? <AppShell /> : <AuthScreen />
}

export default function Page() {
  return (
    <StoreProvider>
      <Gate />
    </StoreProvider>
  )
}
