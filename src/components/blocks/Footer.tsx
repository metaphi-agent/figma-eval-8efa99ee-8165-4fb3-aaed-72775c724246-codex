import { Button } from '../ui/Button'
import { TextInput } from '../ui/TextField'
import { Container } from '../layout/Container'
import type { ReactNode } from 'react'

function SocialIcon({
  title,
  children,
}: {
  title: string
  children: ReactNode
}) {
  return (
    <a
      href="#"
      onClick={(e) => e.preventDefault()}
      className="inline-flex size-10 items-center justify-center rounded-full bg-white text-positivus-dark outline-none transition-colors duration-150 hover:bg-positivus-grey focus-visible:ring-2 focus-visible:ring-positivus-green/50"
      aria-label={title}
    >
      {children}
    </a>
  )
}

export function Footer({ onNavigate }: { onNavigate: (id: string) => void }) {
  return (
    <footer className="bg-white pb-12">
      <Container className="pt-10">
        <div className="rounded-t-[45px] bg-positivus-dark px-6 py-10 text-white lg:px-[60px] lg:py-[55px]">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
            <button
              type="button"
              onClick={() => onNavigate('top')}
              className="flex items-center gap-3 rounded-lg outline-none transition-colors duration-150 hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-positivus-green/60"
              aria-label="Go to top"
            >
              <img
                src="./assets/330-1194.svg"
                alt="Positivus"
                className="h-9 w-auto invert"
              />
            </button>

            <nav className="flex flex-col gap-3 text-[18px] leading-[22.97px] lg:flex-row lg:items-center lg:gap-8">
              {[
                { label: 'About us', id: 'about' },
                { label: 'Services', id: 'services' },
                { label: 'Use Cases', id: 'case-studies' },
                { label: 'Pricing', id: 'pricing' },
                { label: 'Blog', id: 'blog' },
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className="w-fit rounded-md px-2 py-1 text-left underline-offset-4 outline-none transition-colors duration-150 hover:bg-white/10 hover:underline focus-visible:ring-2 focus-visible:ring-positivus-green/60"
                  onClick={() => onNavigate(item.id)}
                >
                  {item.label}
                </button>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              <SocialIcon title="LinkedIn">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M6.94 6.5A2.25 2.25 0 1 1 6.94 2a2.25 2.25 0 0 1 0 4.5ZM4.75 21.5h4.38V8.8H4.75v12.7ZM11.5 8.8h4.2v1.74h.06c.58-1.1 2.02-2.26 4.16-2.26 4.44 0 5.26 2.92 5.26 6.72v6.5H20.8v-5.76c0-1.37-.02-3.13-1.9-3.13-1.9 0-2.2 1.49-2.2 3.03v5.86H11.5V8.8Z"
                    fill="currentColor"
                  />
                </svg>
              </SocialIcon>
              <SocialIcon title="Facebook">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M13.5 22v-8h2.7l.4-3H13.5V9.1c0-.86.24-1.44 1.48-1.44H16.7V5c-.3-.04-1.34-.12-2.56-.12-2.54 0-4.28 1.55-4.28 4.4V11H7v3h2.86v8h3.64Z"
                    fill="currentColor"
                  />
                </svg>
              </SocialIcon>
              <SocialIcon title="Twitter">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M19.7 8.24c.01.17.01.35.01.52C19.7 14.1 15.64 20 8.22 20c-2.28 0-4.39-.67-6.17-1.82.32.04.63.05.96.05 1.89 0 3.63-.64 5.01-1.73a3.06 3.06 0 0 1-2.86-2.12c.19.03.38.05.59.05.27 0 .54-.04.79-.1a3.06 3.06 0 0 1-2.45-3.01v-.04c.41.23.88.37 1.38.39A3.05 3.05 0 0 1 4.4 7.9a8.68 8.68 0 0 0 6.3 3.19 3.44 3.44 0 0 1-.08-.7 3.05 3.05 0 0 1 5.28-2.08 6.02 6.02 0 0 0 1.94-.74 3.03 3.03 0 0 1-1.34 1.68 6.08 6.08 0 0 0 1.76-.48 6.42 6.42 0 0 1-1.53 1.57Z"
                    fill="currentColor"
                  />
                </svg>
              </SocialIcon>
            </div>
          </div>

          <div className="mt-10 grid gap-10 lg:mt-[50px] lg:grid-cols-[1fr_1fr] lg:items-start">
            <div className="space-y-6">
              <div className="w-fit rounded-[7px] bg-positivus-green px-[7px] py-[2px] text-positivus-dark">
                <div className="text-[20px] font-medium leading-[25.52px]">Contact us:</div>
              </div>

              <div className="space-y-2 text-[18px] leading-[22.97px] text-white/90">
                <div>Email: info@positivus.com</div>
                <div>Phone: 555-567-8901</div>
                <div>Address: 1234 Main St, Moonstone City, Stardust State 12345</div>
              </div>
            </div>

            <form
              className="rounded-[14px] bg-white/10 p-6 lg:p-8"
              onSubmit={(e) => e.preventDefault()}
            >
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
                <TextInput
                  type="email"
                  placeholder="Email"
                  aria-label="Email"
                  className="border-white/25 bg-transparent text-white placeholder:text-white/60 focus:border-white focus:ring-positivus-green/40"
                />
                <Button
                  type="submit"
                  variant="secondary"
                  size="md"
                  className="h-[54px] w-full px-8 lg:w-auto"
                >
                  Subscribe to news
                </Button>
              </div>
            </form>
          </div>

          <div className="mt-10 h-px w-full bg-white/15 lg:mt-[50px]" />

          <div className="mt-6 flex flex-col gap-3 text-[18px] leading-[22.97px] text-white/80 lg:flex-row lg:items-center lg:justify-between">
            <div>© {new Date().getFullYear()} Positivus. All Rights Reserved.</div>
            <button
              type="button"
              className="w-fit rounded-md px-2 py-1 text-left underline-offset-4 outline-none transition-colors duration-150 hover:bg-white/10 hover:underline focus-visible:ring-2 focus-visible:ring-positivus-green/60"
              onClick={() => {}}
            >
              Privacy Policy
            </button>
          </div>
        </div>
      </Container>
    </footer>
  )
}
