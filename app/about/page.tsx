import type { Metadata } from 'next';
import Image from 'next/image';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { ConsultationCTA } from '@/components/ui/consultation-cta';
import { SectionHeader } from '@/components/ui/section-header';
import { WHY_CHOOSE_US, WORKFLOW_STEPS } from '@/lib/site-data';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Learn about Siddhartha Architect & Consultant — an integrated architecture, structural engineering, and construction consultancy in Butwal and Kathmandu, Nepal.',
};

const container = 'mx-auto w-full max-w-[1200px] px-5 sm:px-8';

const values = [
  {
    number: '01',
    title: 'Engineering Judgement',
    description:
      'We apply rigorous technical judgement to soil conditions, seismic requirements, and site constraints before a single line is finalized.',
  },
  {
    number: '02',
    title: 'Clear Counsel',
    description:
      'We explain design trade-offs, structural systems, and cost implications plainly so clients make confident, informed decisions.',
  },
  {
    number: '03',
    title: 'Long-Term Thinking',
    description:
      'Every drawing and material specification is evaluated for buildability, maintenance longevity, and enduring architectural character.',
  },
];

export default function AboutPage() {
  return (
    <>
      <SiteHeader />

      <main>
        {/* Page Header */}
        <section className="arch-grid-bg border-b border-border bg-surface py-16 sm:py-20 lg:py-24">
          <div className={container}>
            <SectionHeader
              eyebrow="About Siddhartha"
              title="Architecture & civil engineering grounded in practical experience"
              description="We combine regional context across Butwal and Kathmandu with the technical discipline of an integrated architecture and construction consultancy."
            />
          </div>
        </section>

        {/* Studio Overview */}
        <section className="bg-white py-20 sm:py-24">
          <div className={container}>
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-6">
                <SectionHeader
                  eyebrow="Our Practice"
                  title="Strong projects start with clear information"
                />

                <p className="mt-5 text-base leading-relaxed text-muted sm:text-[17px]">
                  Based in Butwal with active consultancy across Kathmandu and
                  Nepal, Siddhartha Architect &amp; Consultant helps private
                  homeowners, commercial developers, and institutions plan,
                  design, and deliver buildings with precision.
                </p>

                <p className="mt-4 text-base leading-relaxed text-muted sm:text-[17px]">
                  By uniting architectural design, structural engineering,
                  interior space planning, and on-site construction supervision
                  under one roof, we protect design intent while maintaining
                  strict control over safety, budgets, and timelines.
                </p>
              </div>

              <div className="lg:col-span-6">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border bg-surface">
                  <Image
                    src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1400&q=85"
                    alt="Architectural drawings and engineering plans on studio desk"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-center"
                  />
                </div>
              </div>
            </div>

            {/* Core Values */}
            <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
              {values.map((value) => (
                <article
                  key={value.title}
                  className="rounded-2xl border border-border bg-surface p-7 sm:p-8"
                >
                  <span className="font-heading text-xs font-semibold tracking-widest text-accent">
                    {value.number}
                  </span>
                  <h3 className="mt-4 font-heading text-xl font-semibold text-ink">
                    {value.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {value.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="border-t border-border bg-surface py-20 sm:py-24">
          <div className={container}>
            <SectionHeader
              eyebrow="Standards"
              title="What defines our consultancy"
              description="Our commitment to seismic compliance, transparent costing, and accountable supervision."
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

        {/* Process */}
        <section className="border-t border-border bg-white py-20 sm:py-24">
          <div className={container}>
            <SectionHeader
              eyebrow="Methodology"
              title="From initial brief to completed handover"
            />

            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
              {WORKFLOW_STEPS.map((item) => (
                <article
                  key={item.step}
                  className="rounded-2xl border border-border bg-white p-7"
                >
                  <span className="font-heading text-3xl font-semibold text-accent/25">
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

        <ConsultationCTA />
      </main>

      <SiteFooter />
    </>
  );
}
