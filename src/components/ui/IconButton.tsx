import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { cn } from '../../lib/cn'

type IconButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode
  variant?: 'dark' | 'light'
}

export function IconButton({
  className,
  children,
  variant = 'light',
  disabled,
  ...props
}: IconButtonProps) {
  return (
    <button
      className={cn(
        'inline-flex size-12 items-center justify-center rounded-full border outline-none transition-colors duration-150',
        'focus-visible:ring-2 focus-visible:ring-positivus-green/60 focus-visible:ring-offset-2 focus-visible:ring-offset-white',
        disabled && 'cursor-not-allowed opacity-60',
        variant === 'light' &&
          'border-positivus-dark bg-white text-positivus-dark hover:bg-positivus-grey active:bg-positivus-grey/80',
        variant === 'dark' &&
          'border-white/15 bg-white/10 text-white hover:bg-white/15 active:bg-white/20',
        className,
      )}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  )
}

