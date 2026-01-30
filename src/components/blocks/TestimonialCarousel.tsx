import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { IconButton } from '../ui/IconButton'
import { cn } from '../../lib/cn'

type Testimonial = {
  quote: string
  name: string
  title: string
}

export function TestimonialCarousel({ className }: { className?: string }) {
  const testimonials = useMemo<Testimonial[]>(
    () => [
      {
        quote:
          '“We have been working with Positivus for the past year and have seen a significant increase in website traffic and leads. The team is professional, responsive, and truly cares about our success.”',
        name: 'John Smith',
        title: 'Marketing Director at XYZ Corp',
      },
      {
        quote:
          '“The strategists at Positivus helped us refine our messaging and improve conversion. Their process is clear, their communication is great, and results speak for themselves.”',
        name: 'Sarah Johnson',
        title: 'Founder of BrightSide Studio',
      },
      {
        quote:
          '“From SEO to paid campaigns, Positivus delivered a cohesive plan and executed quickly. We saw measurable improvements in a matter of weeks.”',
        name: 'Michael Lee',
        title: 'Growth Lead at NovaTech',
      },
      {
        quote:
          '“Working with Positivus has been one of the best decisions for our business. The team brought both creativity and discipline to our marketing efforts.”',
        name: 'Emily Davis',
        title: 'COO at GreenLeaf',
      },
      {
        quote:
          '“Their reporting and insights are incredibly valuable. We always know what’s working and what the next step is.”',
        name: 'Daniel Wilson',
        title: 'Head of Marketing at CloudNine',
      },
    ],
    [],
  )

  const [activeIndex, setActiveIndex] = useState(0)
  const total = testimonials.length

  const goPrev = () => setActiveIndex((i) => (i - 1 + total) % total)
  const goNext = () => setActiveIndex((i) => (i + 1) % total)

  return (
    <div className={cn('relative', className)}>
      <div className="overflow-hidden px-6 pb-10 pt-10 lg:px-[60px] lg:pb-[60px] lg:pt-[60px]">
        <motion.div
          className="flex"
          animate={{ x: `-${activeIndex * 100}%` }}
          transition={{ type: 'spring', stiffness: 150, damping: 24 }}
        >
          {testimonials.map((t) => (
            <div key={t.name} className="w-full shrink-0">
              <div className="mx-auto max-w-[700px]">
                <div className="relative rounded-[45px] border border-white/35 px-6 py-8 text-white lg:px-10 lg:py-10">
                  <p className="text-[18px] leading-[22.97px] text-white/90">{t.quote}</p>
                  <div className="absolute -bottom-3 left-16 size-6 rotate-45 border-b border-r border-white/35 bg-positivus-dark" />
                </div>
                <div className="mt-8 pl-6">
                  <div className="text-[20px] font-medium leading-[25.52px] text-positivus-green">
                    {t.name}
                  </div>
                  <div className="mt-1 text-[18px] leading-[22.97px] text-white/80">
                    {t.title}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </motion.div>

        <div className="mt-10 flex items-center justify-between lg:mt-[60px]">
          <IconButton variant="dark" onClick={goPrev} aria-label="Previous testimonial">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M15 18l-6-6 6-6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </IconButton>

          <div className="flex items-center gap-3">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`Go to testimonial ${idx + 1}`}
                aria-current={idx === activeIndex}
                onClick={() => setActiveIndex(idx)}
                className={cn(
                  'size-3 rounded-full outline-none transition-colors duration-150',
                  idx === activeIndex ? 'bg-positivus-green' : 'bg-white/25 hover:bg-white/40',
                )}
              />
            ))}
          </div>

          <IconButton variant="dark" onClick={goNext} aria-label="Next testimonial">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M9 6l6 6-6 6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </IconButton>
        </div>
      </div>
    </div>
  )
}

