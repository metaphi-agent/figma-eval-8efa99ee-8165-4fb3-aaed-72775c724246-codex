import { cn } from '../../lib/cn'

export function TeamCard({
  name,
  title,
  bio,
  initials,
  className,
}: {
  name: string
  title: string
  bio: string
  initials: string
  className?: string
}) {
  return (
    <div
      className={cn(
        'rounded-[45px] border border-positivus-dark bg-white px-6 py-6 shadow-[0px_5px_0px_0px_#191A23] lg:px-[35px]',
        className,
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="grid size-[70px] place-items-center rounded-full bg-positivus-grey text-[22px] font-semibold text-positivus-dark">
            {initials}
          </div>
          <div>
            <div className="text-[20px] font-medium leading-[25.52px] text-positivus-dark">
              {name}
            </div>
            <div className="text-[18px] leading-[22.97px] text-positivus-dark/70">
              {title}
            </div>
          </div>
        </div>

        <a
          href="#"
          onClick={(e) => e.preventDefault()}
          className="grid size-10 place-items-center rounded-full bg-positivus-dark text-white outline-none transition-colors duration-150 hover:bg-positivus-dark/90 focus-visible:ring-2 focus-visible:ring-positivus-green/60"
          aria-label={`Open LinkedIn profile for ${name}`}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path
              d="M6.94 6.5A2.25 2.25 0 1 1 6.94 2a2.25 2.25 0 0 1 0 4.5ZM4.75 21.5h4.38V8.8H4.75v12.7ZM11.5 8.8h4.2v1.74h.06c.58-1.1 2.02-2.26 4.16-2.26 4.44 0 5.26 2.92 5.26 6.72v6.5H20.8v-5.76c0-1.37-.02-3.13-1.9-3.13-1.9 0-2.2 1.49-2.2 3.03v5.86H11.5V8.8Z"
              fill="currentColor"
            />
          </svg>
        </a>
      </div>

      <div className="mt-6 h-px w-full bg-positivus-dark/20" />

      <p className="mt-6 text-[18px] leading-[22.97px] text-positivus-dark">
        {bio}
      </p>
    </div>
  )
}

