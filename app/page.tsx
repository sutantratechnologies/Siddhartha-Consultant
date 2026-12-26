import Image from 'next/image';
import Link from 'next/link';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { ArchitecturalIcon } from '@/components/ui/architectural-icon';
import { ConsultationCTA } from '@/components/ui/consultation-cta';
import { SectionHeader } from '@/components/ui/section-header';
import { getGoogleReviews } from '@/lib/google-reviews';
import type { Metadata } from 'next';
import {
  SERVICES,
  SITE_INFO,
  WHY_CHOOSE_US,
  WORKFLOW_STEPS,
} from '@/lib/site-data';


export const metadata: Metadata = {
  title: 'Architectural Design & Construction Consultancy in Butwal, Nepal',
  description:
    'Looking for architectural design, house planning, structural engineering or construction consultancy in Butwal, Nepal? Let Siddhartha Architect & Consultant help bring your vision to life.',

  alternates: {
    canonical: 'https://www.siddharthaconsultant.com/',
  },

  openGraph: {
    title: 'Siddhartha Architect & Consultant | Butwal, Nepal',
    description:
      'Professional architectural design, house planning, structural engineering and construction consultancy in Butwal, Lumbini, Nepal.',
    url: 'https://www.siddharthaconsultant.com/',
    siteName: 'Siddhartha Architect & Consultant',
    locale: 'en_US',
    type: 'website',
  },

  twitter: {
    card: 'summary_large_image',
    title: 'Siddhartha Architect & Consultant',
    description:
      'Architectural design, structural engineering and construction consultancy in Nepal.',
  },
};


const container = 'mx-auto w-full max-w-[1200px] px-5 sm:px-8';

function StarRating({ rating = 5 }: { rating?: number }) {
  const filled = Math.max(1, Math.min(5, Math.round(rating)));
  return (
    <div
      className="flex items-center gap-0.5"
      aria-label={`${filled} out of 5 stars`}
    >
      {Array.from({ length: 5 }).map((_, index) => (
        <svg
          key={index}
          viewBox="0 0 20 20"
          fill="currentColor"
          className={`h-4 w-4 ${index < filled ? 'text-[#FBBC04]' : 'text-[#DADCE0]'}`}
          aria-hidden="true"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

function GoogleMark() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.51h6.47a5.54 5.54 0 0 1-2.4 3.63v3.01h3.88c2.27-2.09 3.54-5.17 3.54-8.88Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.07 7.94-2.91l-3.88-3.01c-1.07.72-2.44 1.15-4.06 1.15-3.12 0-5.77-2.11-6.72-4.96H1.28v3.1A12 12 0 0 0 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.27A7.2 7.2 0 0 1 4.9 12c0-.79.14-1.56.38-2.27v-3.1H1.28A12 12 0 0 0 0 12c0 1.94.46 3.77 1.28 5.37l4-3.1Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.77c1.76 0 3.34.61 4.59 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.28 6.63l4 3.1c.95-2.85 3.6-4.96 6.72-4.96Z"
      />
    </svg>
  );
}

export default async function Home() {
  const googleReviewsData = await getGoogleReviews();

  return (
    <>
      <SiteHeader />

      <main>
        {/* 1. Full-Bleed Curved Hero Section */}
        <section className="bg-white">
          <div className="relative isolate flex min-h-[84vh] items-center overflow-hidden rounded-b-[36px] bg-black text-white shadow-[0_24px_60px_rgba(33,56,78,0.12)] sm:min-h-[88vh] sm:rounded-b-[56px] lg:min-h-[92vh] lg:rounded-b-[72px]">
            <Image
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2200&q=90"
              alt="Modern luxury residential home exterior with clean architectural lines"
              fill
              priority
              sizes="100vw"
              className="-z-20 object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 -z-10 bg-linear-to-b from-black/45 via-black/15 to-black/65"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 -z-10 bg-linear-to-r from-black/55 via-black/20 to-transparent"
            />

            <div className={`${container} pt-32 pb-20 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28`}>
              <div className="max-w-3xl">
                <p className="inline-flex items-center gap-3 text-xs font-semibold tracking-[0.18em] text-white/90 uppercase">
                  <span aria-hidden="true" className="h-px w-8 bg-accent" />
                  Architects · Engineers · Builders
                </p>

                <h1 className="mt-5 font-heading text-4xl leading-[1.06] font-semibold tracking-[-0.03em] text-white sm:text-5xl lg:text-[64px]">
                  Thoughtful Architectural Design & Construction in Nepal.
                </h1>

                <p className="mt-6 max-w-xl text-base leading-relaxed text-white/90 sm:text-lg sm:leading-relaxed">
                  Home design, structural engineering, and construction support
                  in Butwal, Lumbini, and across Nepal.
                </p>

                <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
                  <a
                    href={SITE_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-accent px-7 py-3.5 text-sm font-semibold tracking-wide text-white transition-colors duration-200 hover:bg-accent-hover"
                  >
                    Chat on WhatsApp
                    <span aria-hidden="true">→</span>
                  </a>

                  <a
                    href={SITE_INFO.phoneHref}
                    className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/35 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-xs transition-colors duration-200 hover:border-white/65 hover:bg-white/20"
                  >
                    Call {SITE_INFO.phone}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Company Introduction */}
        <section className="bg-white py-20 sm:py-24 lg:py-28">
          <div className={container}>
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-6">
                <SectionHeader
                  eyebrow="About Us"
                  title="Practical design and honest work"
                  description="Based in Butwal, Lumbini with work across Nepal, we help you plan, design, and build with confidence."
                />

                <p className="mt-5 text-base leading-relaxed text-muted">
                  We handle drawings, engineering, and site supervision
                  together—keeping your project clear, safe, and on budget.
                </p>

                <div className="mt-9 grid grid-cols-3 gap-6 border-t border-border pt-8">
                  <div>
                    <p className="m-0 font-heading text-2xl font-semibold text-ink sm:text-3xl">
                      Complete
                    </p>
                    <p className="mt-1 mb-0 text-xs font-medium text-muted sm:text-sm">
                      Design &amp; Construction
                    </p>
                  </div>
                  <div>
                    <p className="m-0 font-heading text-2xl font-semibold text-ink sm:text-3xl">
                      Trusted
                    </p>
                    <p className="mt-1 mb-0 text-xs font-medium text-muted sm:text-sm">
                      Architects &amp; Engineers
                    </p>
                  </div>
                  <div>
                    <p className="m-0 font-heading text-2xl font-semibold text-ink sm:text-3xl">
                      Easy
                    </p>
                    <p className="mt-1 mb-0 text-xs font-medium text-muted sm:text-sm">
                      WhatsApp Support
                    </p>
                  </div>
                </div>

                <div className="mt-8">
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-accent transition-colors hover:text-accent-hover"
                  >
                    Learn more about our practice
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border bg-surface">
                  <Image
                    src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1400&q=85"
                    alt="Architectural blueprints, technical drawings, and planning workspace"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-center"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Core Services */}
        <section className="bg-white py-20 sm:py-24 lg:py-28">
          <div className={container}>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <SectionHeader
                eyebrow="Our Services"
                title="How we can help"
                description="Design, engineering, and construction support for your project."
              />

              <Link
                href="/services"
                className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-accent transition-colors hover:text-accent-hover"
              >
                View detailed services
                <span aria-hidden="true">→</span>
              </Link>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {SERVICES.map((service) => (
                <article
                  key={service.id}
                  className="group flex flex-col justify-between rounded-2xl border border-border bg-white p-7 transition-all duration-200 hover:border-accent/40 hover:shadow-[0_12px_30px_rgba(33,56,78,0.06)]"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-surface text-accent transition-colors duration-200 group-hover:bg-accent group-hover:text-white">
                        <ArchitecturalIcon name={service.icon} className="h-5 w-5" />
                      </span>
                      <span className="font-heading text-xs font-semibold tracking-widest text-muted/70">
                        {service.number}
                      </span>
                    </div>

                    <h3 className="mt-6 font-heading text-lg leading-snug font-semibold text-ink">
                      {service.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-muted">
                      {service.shortDescription}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-border pt-4">
                    <Link
                      href={`/services#${service.id}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-accent uppercase transition-colors hover:text-accent-hover"
                    >
                      Explore scope
                      <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </article>
              ))}

              {/* Direct WhatsApp Summary Card */}
              <article className="flex flex-col justify-between rounded-2xl border border-accent bg-accent p-7 text-white sm:col-span-2 lg:col-span-2">
                <div>
                  <span className="text-xs font-semibold tracking-[0.16em] text-white/70 uppercase">
                    Direct Consultation
                  </span>
                  <h3 className="mt-4 max-w-lg font-heading text-2xl leading-snug font-semibold text-white">
                    Need quick advice on your plot or building plan?
                  </h3>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/80">
                    Message our senior team directly on WhatsApp—no forms or
                    waiting.
                  </p>
                </div>

                <div className="mt-8">
                  <a
                    href={SITE_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-accent transition-colors hover:bg-white/90"
                  >
                    Message on WhatsApp
                    <span aria-hidden="true">→</span>
                  </a>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* 4. Why Choose Us */}
        <section className="bg-white py-20 sm:py-24 lg:py-28">
          <div className={container}>
            <SectionHeader
              eyebrow="Why Choose Us"
              title="Simple, honest, and dependable"
              description="Safe structures, clear pricing, and direct communication."
            />

            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {WHY_CHOOSE_US.map((item) => (
                <article
                  key={item.title}
                  className="rounded-2xl border border-border bg-white p-7"
                >
                  <span className="inline-block rounded-full bg-surface px-3.5 py-1 text-xs font-semibold tracking-wider text-accent uppercase">
                    {item.metric}
                  </span>
                  <h3 className="mt-5 font-heading text-lg font-semibold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Our Working Process */}
        <section className="bg-white py-20 sm:py-24 lg:py-28">
          <div className={container}>
            <SectionHeader
              eyebrow="How We Work"
              title="Four simple steps"
              description="From your first message to handing over the keys."
            />

            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
              {WORKFLOW_STEPS.map((item) => (
                <article
                  key={item.step}
                  className="relative rounded-2xl border border-border bg-white p-7"
                >
                  <span className="font-heading text-3xl font-semibold tracking-tight text-accent/25">
                    {item.step}
                  </span>
                  <h3 className="mt-4 font-heading text-lg font-semibold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Google Reviews & Client Opinions */}
        <section className="bg-white py-20 sm:py-24 lg:py-28">
          <div className={container}>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <SectionHeader
                eyebrow="Google Reviews"
                title="Client opinions on our work"
                description="Verified feedback from our clients on Google Maps."
              />

              <a
                href={googleReviewsData.googleMapsUri}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-3 rounded-full border border-[#DADCE0] bg-white px-5 py-3 shadow-[0_1px_3px_rgba(60,64,67,0.08)] transition-shadow hover:shadow-[0_2px_6px_rgba(60,64,67,0.14)]"
              >
                <GoogleMark />
                <StarRating rating={googleReviewsData.rating} />
                <span className="text-sm font-semibold text-[#202124]">
                  {googleReviewsData.rating.toFixed(1)} · Google Reviews
                  {googleReviewsData.totalReviews
                    ? ` (${googleReviewsData.totalReviews})`
                    : ''}
                </span>
              </a>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
              {googleReviewsData.reviews.map((review) => {
                const initial = review.author.trim().charAt(0).toUpperCase();
                return (
                  <figure
                    key={review.author}
                    className="m-0 flex flex-col justify-between rounded-2xl border border-[#DADCE0] bg-white p-7 shadow-[0_1px_3px_rgba(60,64,67,0.08)]"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <span
                            aria-hidden="true"
                            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink text-sm font-semibold text-white"
                          >
                            {initial}
                          </span>
                          <div>
                            <p className="m-0 font-heading text-sm font-semibold text-[#202124]">
                              {review.author}
                            </p>
                            <p className="mt-0.5 mb-0 text-xs text-[#5F6368]">
                              {review.context}
                            </p>
                          </div>
                        </div>

                        <GoogleMark />
                      </div>

                      <div className="mt-4">
                        <StarRating rating={review.rating} />
                      </div>

                      <blockquote className="m-0 mt-3 text-[15px] leading-relaxed text-[#3C4043]">
                        “{review.quote}”
                      </blockquote>
                    </div>
                  </figure>
                );
              })}
            </div>
          </div>
        </section>

        {/* 7. Direct WhatsApp & Phone CTA */}
        <ConsultationCTA />
      </main>

      {/* 8. Professional Footer */}
      <SiteFooter />
    </>
  );
}

