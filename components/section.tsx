import { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface SectionProps {
  children: ReactNode
  className?: string
  background?: 'primary' | 'background' | 'card' | 'muted'
  padding?: 'sm' | 'md' | 'lg'
  border?: 'top' | 'bottom' | 'both' | 'none'
}

export function Section({
  children,
  className,
  background = 'background',
  padding = 'lg',
  border = 'none',
}: SectionProps) {
  const bgMap = {
    primary: 'bg-primary text-primary-foreground',
    background: 'bg-background',
    card: 'bg-card',
    muted: 'bg-muted',
  }

  const paddingMap = {
    sm: 'py-8 md:py-12',
    md: 'py-12 md:py-16',
    lg: 'py-16 md:py-24',
  }

  const borderMap = {
    top: 'border-t border-border',
    bottom: 'border-b border-border',
    both: 'border-t border-b border-border',
    none: '',
  }

  return (
    <section
      className={cn(
        'w-full',
        bgMap[background],
        paddingMap[padding],
        borderMap[border],
        className
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {children}
      </div>
    </section>
  )
}
