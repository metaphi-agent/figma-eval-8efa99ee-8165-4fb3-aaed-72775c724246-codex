import type { InputHTMLAttributes, ReactNode, TextareaHTMLAttributes } from 'react'
import { cn } from '../../lib/cn'

export function FieldLabel({
  htmlFor,
  children,
  className,
}: {
  htmlFor?: string
  children: ReactNode
  className?: string
}) {
  return (
    <label
      htmlFor={htmlFor}
      className={cn('text-[16px] font-medium text-positivus-dark', className)}
    >
      {children}
    </label>
  )
}

export function TextInput({
  className,
  ...props
}: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        'h-[54px] w-full rounded-[14px] border border-positivus-dark/20 bg-white px-5 text-[18px] text-positivus-dark outline-none transition-colors duration-150 placeholder:text-positivus-dark/40',
        'focus:border-positivus-dark focus:ring-2 focus:ring-positivus-green/40',
        className,
      )}
      {...props}
    />
  )
}

export function TextArea({
  className,
  ...props
}: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={cn(
        'min-h-[160px] w-full resize-y rounded-[14px] border border-positivus-dark/20 bg-white px-5 py-4 text-[18px] text-positivus-dark outline-none transition-colors duration-150 placeholder:text-positivus-dark/40',
        'focus:border-positivus-dark focus:ring-2 focus:ring-positivus-green/40',
        className,
      )}
      {...props}
    />
  )
}

