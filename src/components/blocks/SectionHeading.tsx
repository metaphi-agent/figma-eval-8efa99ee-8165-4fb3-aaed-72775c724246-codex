import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

export function SectionHeading({
  title,
  description,
  className,
}: {
  title: ReactNode
  description: ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        'flex flex-col gap-4 lg:flex-row lg:items-start lg:gap-10',
        className,
      )}
    >
      <div className="w-fit rounded-[7px] bg-positivus-green px-[7px] py-[2px]">
        <h2 className="text-[40px] font-medium leading-[51.04px] text-positivus-dark">
          {title}
        </h2>
      </div>
      <p className="max-w-[580px] text-[18px] leading-[22.97px] text-positivus-dark">
        {description}
      </p>
    </div>
  )
}

