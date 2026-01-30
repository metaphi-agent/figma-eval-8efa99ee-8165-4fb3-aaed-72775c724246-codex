import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

type ContainerProps = {
  className?: string
  children: ReactNode
}

export function Container({ className, children }: ContainerProps) {
  return (
    <div className={cn('mx-auto w-full max-w-[1240px] px-6 lg:px-0', className)}>
      {children}
    </div>
  )
}

