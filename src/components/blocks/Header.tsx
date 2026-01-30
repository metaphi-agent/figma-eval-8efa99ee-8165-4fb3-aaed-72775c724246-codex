import { useMemo, useState } from 'react'
import { cn } from '../../lib/cn'
import { Button } from '../ui/Button'

type NavItem = { label: string; targetId: string }

export function Header({
  onNavigate,
  className,
}: {
  onNavigate: (targetId: string) => void
  className?: string
}) {
  const [isOpen, setIsOpen] = useState(false)

  const navItems = useMemo<NavItem[]>(
    () => [
      { label: 'About us', targetId: 'about' },
      { label: 'Services', targetId: 'services' },
      { label: 'Use Cases', targetId: 'case-studies' },
      { label: 'Pricing', targetId: 'pricing' },
      { label: 'Blog', targetId: 'blog' },
    ],
    [],
  )

  return (
    <header className={cn('bg-white', className)}>
      <div className="mx-auto flex w-full max-w-[1240px] items-center justify-between px-6 py-6 lg:px-0">
        <button
          type="button"
          className="flex items-center gap-3 rounded-lg outline-none transition-colors duration-150 hover:bg-positivus-grey focus-visible:ring-2 focus-visible:ring-positivus-green/50"
          onClick={() => onNavigate('top')}
          aria-label="Go to top"
        >
          <img src="./assets/330-1194.svg" alt="Positivus" className="h-9 w-auto" />
        </button>

        <nav className="hidden items-center gap-10 text-[20px] leading-[28px] text-positivus-dark lg:flex">
          {navItems.map((item) => (
            <button
              key={item.targetId}
              type="button"
              className="rounded-md px-2 py-1 outline-none transition-colors duration-150 hover:bg-positivus-grey focus-visible:ring-2 focus-visible:ring-positivus-green/50"
              onClick={() => onNavigate(item.targetId)}
            >
              {item.label}
            </button>
          ))}
          <Button
            size="md"
            variant="ghost"
            className="h-[56px] border border-positivus-dark bg-white px-7 hover:bg-positivus-grey"
            onClick={() => onNavigate('contact')}
          >
            Request a quote
          </Button>
        </nav>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-[14px] border border-positivus-dark/20 bg-white px-4 py-3 text-positivus-dark outline-none transition-colors duration-150 hover:bg-positivus-grey focus-visible:ring-2 focus-visible:ring-positivus-green/50 lg:hidden"
          onClick={() => setIsOpen((v) => !v)}
          aria-expanded={isOpen}
          aria-label="Toggle menu"
        >
          <div className="flex flex-col gap-1.5">
            <span className={cn('h-0.5 w-6 bg-current transition-transform', isOpen && 'translate-y-2 rotate-45')} />
            <span className={cn('h-0.5 w-6 bg-current transition-opacity', isOpen && 'opacity-0')} />
            <span className={cn('h-0.5 w-6 bg-current transition-transform', isOpen && '-translate-y-2 -rotate-45')} />
          </div>
        </button>
      </div>

      {isOpen ? (
        <div className="border-t border-positivus-dark/10 bg-white lg:hidden">
          <div className="mx-auto w-full max-w-[1240px] px-6 py-4">
            <div className="flex flex-col gap-2">
              {navItems.map((item) => (
                <button
                  key={item.targetId}
                  type="button"
                  className="w-full rounded-[14px] px-4 py-3 text-left text-[20px] leading-[28px] text-positivus-dark outline-none transition-colors duration-150 hover:bg-positivus-grey focus-visible:ring-2 focus-visible:ring-positivus-green/50"
                  onClick={() => {
                    onNavigate(item.targetId)
                    setIsOpen(false)
                  }}
                >
                  {item.label}
                </button>
              ))}
              <Button
                size="md"
                variant="ghost"
                className="mt-1 h-[56px] w-full border border-positivus-dark bg-white px-7 hover:bg-positivus-grey"
                onClick={() => {
                  onNavigate('contact')
                  setIsOpen(false)
                }}
              >
                Request a quote
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  )
}
