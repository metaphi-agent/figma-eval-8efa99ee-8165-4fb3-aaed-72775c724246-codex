import { useId } from 'react'
import { cn } from '../../lib/cn'

export function ProcessAccordionItem({
  index,
  title,
  description,
  isOpen,
  onToggle,
}: {
  index: string
  title: string
  description: string
  isOpen: boolean
  onToggle: () => void
}) {
  const contentId = useId()

  return (
    <div
      className={cn(
        'rounded-[45px] border border-positivus-dark bg-white px-6 py-6 shadow-[0px_5px_0px_0px_#191A23] lg:px-[60px]',
        isOpen && 'bg-positivus-green',
      )}
    >
      <div className="flex items-center justify-between gap-6">
        <div className="flex min-w-0 items-center gap-6">
          <div className="text-[30px] font-medium leading-[38.28px] text-positivus-dark lg:text-[60px] lg:leading-[76.56px]">
            {index}
          </div>
          <div className="min-w-0 text-[18px] font-medium leading-[22.97px] text-positivus-dark lg:text-[30px] lg:leading-[38.28px]">
            {title}
          </div>
        </div>

        <button
          type="button"
          className={cn(
            'flex size-12 shrink-0 items-center justify-center rounded-full border border-positivus-dark bg-white text-positivus-dark outline-none transition-colors duration-150 hover:bg-positivus-grey focus-visible:ring-2 focus-visible:ring-positivus-dark/20',
            isOpen && 'bg-positivus-dark text-white hover:bg-positivus-dark/90',
          )}
          aria-expanded={isOpen}
          aria-controls={contentId}
          onClick={onToggle}
        >
          {isOpen ? (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          ) : (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M12 5v14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <path d="M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          )}
        </button>
      </div>

      <div
        id={contentId}
        className={cn(
          'grid transition-[grid-template-rows,opacity] duration-200 ease-out',
          isOpen ? 'mt-6 grid-rows-[1fr] opacity-100' : 'mt-0 grid-rows-[0fr] opacity-0',
        )}
      >
        <div className="overflow-hidden">
          <div className="h-px w-full bg-positivus-dark/50" />
          <p className="mt-6 max-w-[900px] text-[18px] leading-[22.97px] text-positivus-dark">
            {description}
          </p>
        </div>
      </div>
    </div>
  )
}

