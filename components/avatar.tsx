import { initials } from '@/lib/format'
import { cn } from '@/lib/utils'
import type { User } from '@/lib/types'

const sizes = {
  sm: 'h-9 w-9 text-xs',
  md: 'h-11 w-11 text-sm',
  lg: 'h-16 w-16 text-lg',
}

export function Avatar({
  user,
  size = 'md',
  className,
}: {
  user: Pick<User, 'name' | 'avatarColor'>
  size?: keyof typeof sizes
  className?: string
}) {
  return (
    <div
      className={cn(
        'flex shrink-0 items-center justify-center rounded-full border-2 border-foreground font-heading font-bold text-background select-none',
        sizes[size],
        className,
      )}
      style={{ backgroundColor: user.avatarColor }}
      aria-hidden="true"
    >
      {initials(user.name)}
    </div>
  )
}
