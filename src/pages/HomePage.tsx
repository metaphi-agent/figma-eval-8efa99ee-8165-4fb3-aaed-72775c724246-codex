import { useMemo, useState } from 'react'
import { Container } from '../components/layout/Container'
import { Header } from '../components/blocks/Header'
import { SectionHeading } from '../components/blocks/SectionHeading'
import { Button } from '../components/ui/Button'
import { cn } from '../lib/cn'
import { ProcessAccordionItem } from '../components/blocks/Accordion'
import { TeamCard } from '../components/blocks/TeamCard'
import { TestimonialCarousel } from '../components/blocks/TestimonialCarousel'
import { FieldLabel, TextArea, TextInput } from '../components/ui/TextField'
import { Footer } from '../components/blocks/Footer'

function ArrowCircle({ inverse }: { inverse?: boolean }) {
  return (
    <div
      className={cn(
        'grid size-[40px] place-items-center rounded-full',
        inverse ? 'bg-positivus-green text-positivus-dark' : 'bg-positivus-dark text-white',
      )}
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M7 17L17 7"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M10 7h7v7"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  )
}

function ServiceCard({
  titleLines,
  variant,
  titlePill,
  illustration,
}: {
  titleLines: string[]
  variant: 'grey' | 'green' | 'dark'
  titlePill: 'green' | 'white'
  illustration: React.ReactNode
}) {
  const isDark = variant === 'dark'
  const bg =
    variant === 'green'
      ? 'bg-positivus-green'
      : variant === 'dark'
        ? 'bg-positivus-dark'
        : 'bg-positivus-grey'

  const titlePillClasses =
    titlePill === 'green'
      ? 'bg-positivus-green text-positivus-dark'
      : 'bg-white text-positivus-dark'
  const linkText = isDark ? 'text-white' : 'text-positivus-dark'

  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-[45px] border border-positivus-dark shadow-[0px_5px_0px_0px_#191A23]',
        bg,
      )}
    >
      <div className="grid gap-8 p-6 lg:grid-cols-[1fr_240px] lg:items-center lg:p-[50px]">
        <div className="space-y-8">
          <div className="space-y-2">
            {titleLines.map((line, idx) => (
              <div
                key={idx}
                className={cn('w-fit rounded-[7px] px-[7px] py-[2px]', titlePillClasses)}
              >
                <div className="text-[30px] font-medium leading-[38.28px]">{line}</div>
              </div>
            ))}
          </div>

          <button
            type="button"
            className={cn(
              'group inline-flex items-center gap-4 rounded-[14px] outline-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-positivus-green/60',
              isDark ? 'focus-visible:ring-offset-positivus-dark' : 'focus-visible:ring-offset-white',
            )}
            onClick={() => {}}
          >
            <ArrowCircle inverse={isDark} />
            <span className={cn('text-[20px] leading-[25.52px]', linkText)}>
              Learn more
            </span>
          </button>
        </div>

        <div className="justify-self-end">{illustration}</div>
      </div>
    </div>
  )
}

function LogoRow() {
  const logos = useMemo(
    () => [
      { name: 'Amazon', src: './assets/logos/333-1358.svg' },
      { name: 'Dribbble', src: './assets/logos/333-1359.svg' },
      { name: 'Hubspot', src: './assets/logos/333-1360.svg' },
      { name: 'Notion', src: './assets/logos/333-1361.svg' },
      { name: 'Netflix', src: './assets/logos/333-1362.svg' },
      { name: 'Zoom', src: './assets/logos/333-1363.svg' },
    ],
    [],
  )

  return (
    <div className="flex flex-wrap items-center justify-between gap-6 py-4 text-positivus-dark/60">
      {logos.map((logo) => (
        <img
          key={logo.name}
          src={logo.src}
          alt={logo.name}
          className="h-8 w-auto opacity-80 grayscale"
        />
      ))}
    </div>
  )
}

function scrollToId(targetId: string) {
  if (targetId === 'top') {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    return
  }
  const el = document.getElementById(targetId)
  if (!el) return
  const top = el.getBoundingClientRect().top + window.scrollY - 16
  window.scrollTo({ top, behavior: 'smooth' })
}

export default function HomePage() {
  const services = useMemo(
    () => [
      {
        variant: 'grey' as const,
        titlePill: 'green' as const,
        titleLines: ['Search engine', 'optimization'],
        imageSrc: './assets/images/services/336-1587.png',
      },
      {
        variant: 'green' as const,
        titlePill: 'white' as const,
        titleLines: ['Pay-per-click', 'advertising'],
        imageSrc: './assets/images/services/334-1445.png',
      },
      {
        variant: 'dark' as const,
        titlePill: 'white' as const,
        titleLines: ['Social media', 'marketing'],
        imageSrc: './assets/images/services/336-1594.png',
      },
      {
        variant: 'grey' as const,
        titlePill: 'green' as const,
        titleLines: ['Email', 'marketing'],
        imageSrc: './assets/images/services/334-1422.png',
      },
      {
        variant: 'green' as const,
        titlePill: 'white' as const,
        titleLines: ['Content', 'creation'],
        imageSrc: './assets/images/services/334-1446.png',
      },
      {
        variant: 'dark' as const,
        titlePill: 'green' as const,
        titleLines: ['Analytics and', 'tracking'],
        imageSrc: './assets/images/services/336-1577.png',
      },
    ],
    [],
  )

  const process = useMemo(
    () => [
      {
        index: '01',
        title: 'Consultation',
        description:
          'During the initial consultation, we will discuss your business goals and objectives, target audience, and current marketing efforts. This will allow us to understand your needs and tailor our services to best fit your requirements.',
      },
      {
        index: '02',
        title: 'Research and Strategy Development',
        description:
          'We research your market, competitors, and customers to build a strategy that aligns with your goals. You receive a clear action plan across channels, messaging, and measurement.',
      },
      {
        index: '03',
        title: 'Implementation',
        description:
          'We execute campaigns with best practices across SEO, paid media, content, and social. You get transparent updates and an always-on feedback loop.',
      },
      {
        index: '04',
        title: 'Monitoring and Optimization',
        description:
          'We track performance, test improvements, and optimize continuously. Data and insights guide iterative changes to maximize ROI.',
      },
      {
        index: '05',
        title: 'Reporting and Communication',
        description:
          'You receive regular reports and recommendations. We review results together and agree on next steps for sustained growth.',
      },
    ],
    [],
  )

  const [openStep, setOpenStep] = useState('01')

  const [contactType, setContactType] = useState<'hi' | 'quote'>('hi')
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [touched, setTouched] = useState<Record<string, boolean>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success'>('idle')

  const errors = useMemo(() => {
    const next: Record<string, string> = {}
    if (touched.name && !form.name.trim()) next.name = 'Please enter your name.'
    if (touched.email) {
      if (!form.email.trim()) next.email = 'Please enter your email.'
      else if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email.trim()))
        next.email = 'Please enter a valid email.'
    }
    if (touched.message && form.message.trim().length < 10)
      next.message = 'Please write at least 10 characters.'
    return next
  }, [form.email, form.message, form.name, touched.email, touched.message, touched.name])

  const canSubmit =
    form.name.trim() &&
    /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email.trim()) &&
    form.message.trim().length >= 10

  async function onSubmit() {
    setTouched({ name: true, email: true, message: true })
    if (!canSubmit) return
    setIsSubmitting(true)
    setSubmitStatus('idle')
    await new Promise((r) => setTimeout(r, 900))
    setIsSubmitting(false)
    setSubmitStatus('success')
    setForm({ name: '', email: '', message: '' })
    setTouched({})
  }

  return (
    <div className="min-h-screen bg-white text-positivus-dark" id="top">
      <Header onNavigate={scrollToId} />

      <main>
        <Container>
          <section className="pt-4 lg:pt-10" id="about">
            <div className="grid items-center gap-10 lg:grid-cols-2">
              <div className="space-y-8">
                <h1 className="text-[43px] font-medium leading-[54.87px] lg:text-[60px] lg:leading-[76.56px]">
                  Navigating the digital landscape for success
                </h1>
                <p className="max-w-[500px] text-[20px] leading-[28px] text-positivus-dark">
                  Our digital marketing agency helps businesses grow and succeed online through a
                  range of services including SEO, PPC, social media marketing, and content
                  creation.
                </p>
                <Button onClick={() => scrollToId('contact')}>Book a consultation</Button>
              </div>

              <div className="relative">
                <img
                  src="./assets/illustrations/332-1228.svg"
                  alt=""
                  className="mx-auto h-auto w-full max-w-[600px]"
                />
              </div>
            </div>

            <div className="mt-10 lg:mt-[70px]">
              <LogoRow />
            </div>
          </section>

          <section className="mt-14 lg:mt-[70px]" id="services">
            <SectionHeading
              title="Services"
              description="At our digital marketing agency, we offer a range of services to help businesses grow and succeed online. These services include:"
            />

            <div className="mt-10 grid gap-6 lg:mt-[40px] lg:grid-cols-2 lg:gap-10">
              {services.map((s, idx) => (
                <ServiceCard
                  key={idx}
                  titleLines={s.titleLines}
                  variant={s.variant}
                  titlePill={s.titlePill}
                  illustration={
                    <img
                      src={s.imageSrc}
                      alt=""
                      loading="lazy"
                      className="h-auto w-[210px] select-none"
                    />
                  }
                />
              ))}
            </div>
          </section>

          <section className="mt-14 lg:mt-[70px]">
            <div className="rounded-[45px] bg-positivus-grey px-6 py-10 lg:px-[60px] lg:py-[60px]">
              <div className="grid gap-10 lg:grid-cols-[1fr_380px] lg:items-center">
                <div className="space-y-6">
                  <h3 className="text-[30px] font-medium leading-[38.28px]">
                    Let’s make things happen
                  </h3>
                  <p className="max-w-[520px] text-[18px] leading-[22.97px]">
                    Contact us today to learn more about how our digital marketing services can help
                    your business grow and succeed online.
                  </p>
                  <Button onClick={() => scrollToId('contact')}>Get your free proposal</Button>
                </div>

                <div className="hidden justify-self-end lg:block">
                  <div className="aspect-square w-[320px] rounded-[45px] bg-white/70">
                    <div className="grid h-full place-items-center">
                      <svg width="180" height="180" viewBox="0 0 200 200" fill="none" aria-hidden="true">
                        <path
                          d="M100 18l16 56 56 16-56 16-16 56-16-56-56-16 56-16 16-56Z"
                          fill="#B9FF66"
                          stroke="#191A23"
                          strokeWidth="6"
                        />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="mt-14 lg:mt-[70px]" id="case-studies">
            <SectionHeading
              title="Case Studies"
              description="Explore Real-Life Examples of Our Proven Digital Marketing Success through Our Case Studies"
            />

            <div className="mt-10 rounded-[45px] bg-positivus-dark px-6 py-10 text-white lg:mt-[40px] lg:px-[60px] lg:py-[60px]">
              <div className="grid gap-10 lg:grid-cols-3 lg:gap-0 lg:divide-x lg:divide-white/15">
                {[
                  'For a local restaurant, we implemented a targeted PPC campaign that resulted in a 50% increase in website traffic and a 25% increase in sales.',
                  'For a B2B software company, we developed an SEO strategy that resulted in a first page ranking for key keywords and a 200% increase in organic traffic.',
                  'For a national retail chain, we created a social media marketing campaign that increased followers by 25% and generated a 20% increase in online sales.',
                ].map((text, idx) => (
                  <div key={idx} className="lg:px-10">
                    <p className="text-[18px] leading-[22.97px] text-white/85">{text}</p>
                    <button
                      type="button"
                      className="mt-6 inline-flex items-center gap-3 rounded-md px-2 py-1 text-[20px] leading-[25.52px] text-positivus-green outline-none transition-colors duration-150 hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-positivus-green/60"
                      onClick={() => {}}
                    >
                      Learn more <span aria-hidden="true">→</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="mt-14 lg:mt-[70px]" id="process">
            <SectionHeading
              title="Our Working Process"
              description="Step-by-Step Guide to Achieving Your Business Goals"
            />

            <div className="mt-10 space-y-6 lg:mt-[40px]">
              {process.map((step) => (
                <ProcessAccordionItem
                  key={step.index}
                  index={step.index}
                  title={step.title}
                  description={step.description}
                  isOpen={openStep === step.index}
                  onToggle={() => setOpenStep((v) => (v === step.index ? '' : step.index))}
                />
              ))}
            </div>
          </section>

          <section className="mt-14 lg:mt-[70px]" id="team">
            <SectionHeading
              title="Team"
              description="Meet the skilled and experienced team behind our successful digital marketing strategies"
            />

            <div className="mt-10 grid gap-6 lg:mt-[40px] lg:grid-cols-3 lg:gap-10">
              {[
                {
                  initials: 'JS',
                  name: 'John Smith',
                  title: 'CEO and Founder',
                  bio: '10+ years of experience in digital marketing. Expertise in SEO, PPC, and content strategy.',
                },
                {
                  initials: 'JD',
                  name: 'Jane Doe',
                  title: 'Director of Operations',
                  bio: '7+ years of experience in project management and team leadership. Strong organizational skills.',
                },
                {
                  initials: 'MB',
                  name: 'Michael Brown',
                  title: 'Senior SEO Specialist',
                  bio: '5+ years of experience in SEO and content creation. Proficient in keyword research and on-page optimization.',
                },
                {
                  initials: 'EN',
                  name: 'Emily Nguyen',
                  title: 'PPC Manager',
                  bio: '3+ years of experience in paid search advertising. Skilled in campaign management and performance analysis.',
                },
                {
                  initials: 'BC',
                  name: 'Brian Clark',
                  title: 'Social Media Specialist',
                  bio: '4+ years of experience in social media marketing. Proficient in creating and scheduling content.',
                },
                {
                  initials: 'SJ',
                  name: 'Sarah Johnson',
                  title: 'Content Creator',
                  bio: '2+ years of experience in content creation. Skilled in writing and editing, with strong attention to detail.',
                },
              ].map((person) => (
                <TeamCard key={person.name} {...person} />
              ))}
            </div>

            <div className="mt-10 flex justify-start lg:mt-[40px] lg:justify-end">
              <Button size="md" onClick={() => {}}>
                See all team
              </Button>
            </div>
          </section>

          <section className="mt-14 lg:mt-[70px]" id="testimonials">
            <SectionHeading
              title="Testimonials"
              description="Hear from Our Satisfied Clients: Read Our Testimonials to Learn More about Our Digital Marketing Services"
            />

            <div className="mt-10 overflow-hidden rounded-[45px] bg-positivus-dark lg:mt-[40px]">
              <TestimonialCarousel />
            </div>
          </section>

          <section className="mt-14 lg:mt-[70px]" id="contact">
            <SectionHeading
              title="Contact Us"
              description="Connect with Us: Let's Discuss Your Digital Marketing Needs"
            />

            <div className="mt-10 rounded-[45px] bg-positivus-grey px-6 py-10 lg:mt-[40px] lg:px-[100px] lg:py-[60px]">
              <div className="grid gap-10 lg:grid-cols-[1fr_520px] lg:items-start">
                <form
                  className="space-y-6"
                  onSubmit={(e) => {
                    e.preventDefault()
                    void onSubmit()
                  }}
                >
                  <div className="flex items-center gap-6">
                    <label className="flex cursor-pointer items-center gap-3 text-[18px] leading-[22.97px]">
                      <input
                        type="radio"
                        name="type"
                        className="size-5 accent-positivus-dark"
                        checked={contactType === 'hi'}
                        onChange={() => setContactType('hi')}
                      />
                      Say Hi
                    </label>
                    <label className="flex cursor-pointer items-center gap-3 text-[18px] leading-[22.97px]">
                      <input
                        type="radio"
                        name="type"
                        className="size-5 accent-positivus-dark"
                        checked={contactType === 'quote'}
                        onChange={() => setContactType('quote')}
                      />
                      Get a Quote
                    </label>
                  </div>

                  <div className="space-y-2">
                    <FieldLabel htmlFor="name">Name</FieldLabel>
                    <TextInput
                      id="name"
                      placeholder="Name"
                      value={form.name}
                      onChange={(e) => setForm((v) => ({ ...v, name: e.target.value }))}
                      onBlur={() => setTouched((t) => ({ ...t, name: true }))}
                      aria-invalid={Boolean(errors.name)}
                    />
                    {errors.name ? (
                      <div className="text-[14px] text-positivus-dark/70">{errors.name}</div>
                    ) : null}
                  </div>

                  <div className="space-y-2">
                    <FieldLabel htmlFor="email">Email*</FieldLabel>
                    <TextInput
                      id="email"
                      placeholder="Email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm((v) => ({ ...v, email: e.target.value }))}
                      onBlur={() => setTouched((t) => ({ ...t, email: true }))}
                      aria-invalid={Boolean(errors.email)}
                    />
                    {errors.email ? (
                      <div className="text-[14px] text-positivus-dark/70">{errors.email}</div>
                    ) : null}
                  </div>

                  <div className="space-y-2">
                    <FieldLabel htmlFor="message">Message*</FieldLabel>
                    <TextArea
                      id="message"
                      placeholder="Message"
                      value={form.message}
                      onChange={(e) => setForm((v) => ({ ...v, message: e.target.value }))}
                      onBlur={() => setTouched((t) => ({ ...t, message: true }))}
                      aria-invalid={Boolean(errors.message)}
                    />
                    {errors.message ? (
                      <div className="text-[14px] text-positivus-dark/70">{errors.message}</div>
                    ) : null}
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full lg:w-[556px]"
                  >
                    {isSubmitting ? 'Sending…' : 'Send Message'}
                  </Button>

                  {submitStatus === 'success' ? (
                    <div className="text-[16px] text-positivus-dark/70">
                      Thanks! We’ll get back to you shortly.
                    </div>
                  ) : null}
                </form>

                <div className="hidden lg:block">
                  <img
                    src="./assets/illustrations/341-618.svg"
                    alt=""
                    loading="lazy"
                    className="h-auto w-full max-w-[520px]"
                  />
                  <div className="mt-6 text-[14px] text-positivus-dark/50">
                    {contactType === 'quote'
                      ? 'Tell us about your goals and we’ll share a proposal.'
                      : 'Share a quick note and we’ll say hello.'}
                  </div>
                </div>
              </div>
            </div>
          </section>
        </Container>
      </main>

      <Footer onNavigate={scrollToId} />
    </div>
  )
}
