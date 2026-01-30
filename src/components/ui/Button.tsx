import type { ButtonHTMLAttributes } from 'react'
import { cn } from '../../lib/cn'

type ButtonVariant = 'primary' | 'secondary' | 'ghost'
type ButtonSize = 'md' | 'lg'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant
  size?: ButtonSize
}

export function Button({
  className,
  variant = 'primary',
  size = 'lg',
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        'inline-flex select-none items-center justify-center gap-2 rounded-[14px] font-medium outline-none transition-colors duration-150',
        'focus-visible:ring-2 focus-visible:ring-positivus-green/60 focus-visible:ring-offset-2 focus-visible:ring-offset-white',
        disabled && 'cursor-not-allowed opacity-60',
        size === 'lg' && 'h-[68px] px-[35px] text-[20px] leading-[25.52px]',
        size === 'md' && 'h-[52px] px-[26px] text-[18px] leading-[22.97px]',
        variant === 'primary' &&
          'bg-positivus-dark text-white hover:bg-positivus-dark/90 active:bg-positivus-dark/80',
        variant === 'secondary' &&
          'bg-positivus-green text-positivus-dark hover:bg-positivus-green/90 active:bg-positivus-green/80',
        variant === 'ghost' &&
          'bg-transparent text-positivus-dark hover:bg-positivus-grey active:bg-positivus-grey/80',
        className,
      )}
      disabled={disabled}
      {...props}
    />
  )
}

