import type { Metadata } from 'next';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { SectionHeader } from '@/components/ui/section-header';
import { getWhatsAppUrl, SITE_INFO } from '@/lib/site-data';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Contact Siddhartha Architect & Consultant directly on WhatsApp or by phone in Butwal and Kathmandu, Nepal.',
};

const container = 'mx-auto w-full max-w-[1200px] px-5 sm:px-8';

const contactDetails = [
  {
    label: 'Phone & WhatsApp',
    value: SITE_INFO.phone,
    href: SITE_INFO.phoneHref,
  },
  {
    label: 'Email',
    value: SITE_INFO.email,
    href: SITE_INFO.emailHref,
  },
  {
    label: 'Primary Office',
    value: SITE_INFO.primaryOffice,
  },
  {
    label: 'Service Region',
    value: SITE_INFO.serviceArea,
  },
];

const quickTopics = [
  {
    title: 'Architectural Design & Drawings',
    message:
      'Hello Siddhartha Architect & Consultant, I would like to discuss architectural design and drawings for my project.',
  },
  {
    title: 'Construction & Project Execution',
    message:
      'Hello Siddhartha Architect & Consultant, I would like to enquire about construction and site supervision.',
  },
  {
    title: 'Structural Design or Renovation',
    message:
      'Hello Siddhartha Architect & Consultant, I need structural engineering or renovation consultation.',
  },
  {
    title: 'Interior Design & Space Planning',
    message:
      'Hello Siddhartha Architect & Consultant, I would like to discuss interior design and space planning.',
  },
];

export default function ContactPage() {
  return (
    <>
      <SiteHeader />

      <main className="w-full overflow-x-clip">
        {/* Page Header */}
        <section className="arch-grid-bg border-b border-border bg-surface py-16 sm:py-20 lg:py-24">
          <div className={container}>
            <SectionHeader
              eyebrow="Contact Us"
              title="Speak directly with our team"
              description="No forms required. Message us directly on WhatsApp or call our office to discuss your site, drawings, or construction plans."
            />
          </div>
        </section>

        {/* Direct Contact Grid */}
        <section className="bg-white py-20 sm:py-24">
          <div
            className={`${container} grid grid-cols-1 gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16`}
          >
            {/* Contact Information */}
            <div className="min-w-0">
              <SectionHeader
                eyebrow="Direct Channels"
                title="Office & phone details"
                description="Available for consultations, site visits, and engineering reviews across Butwal, Kathmandu, and Nepal."
              />

              <div className="mt-8 flex flex-col gap-6 border-t border-border pt-8">
                {contactDetails.map((detail) => (
                  <div key={detail.label} className="flex min-w-0 flex-col gap-1">
                    <span className="text-xs font-semibold tracking-[0.12em] text-muted uppercase">
                      {detail.label}
                    </span>

                    {detail.href ? (
                      <a
                        href={detail.href}
                        className="w-fit max-w-full break-words font-heading text-lg font-semibold text-ink transition-colors hover:text-accent"
                      >
                        {detail.value}
                      </a>
                    ) : (
                      <span className="font-heading text-lg font-semibold text-ink">
                        {detail.value}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Direct WhatsApp Consultation Card */}
            <div className="rounded-2xl border border-border bg-surface p-7 sm:p-10">
              <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-accent uppercase">
                <span aria-hidden="true" className="h-2 w-2 rounded-full bg-accent" />
                Direct WhatsApp Query
              </span>

              <h2 className="mt-3 font-heading text-2xl font-semibold text-ink sm:text-3xl">
                Start a WhatsApp conversation in one tap
              </h2>

              <p className="mt-3 text-base leading-relaxed text-muted">
                Choose a topic below or start a general chat. You will be
                connected directly with our consultancy team on WhatsApp—no
                forms or waiting.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a
                  href={SITE_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold tracking-wide text-white transition-colors hover:bg-accent-hover"
                >
                  Chat on WhatsApp Now
                  <span aria-hidden="true">→</span>
                </a>

                <a
                  href={SITE_INFO.phoneHref}
                  className="inline-flex min-h-12 items-center justify-center rounded-full border border-ink bg-white px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-white"
                >
                  Call {SITE_INFO.phone}
                </a>
              </div>

              <div className="mt-8 border-t border-border pt-6">
                <p className="m-0 text-xs font-semibold tracking-[0.12em] text-ink uppercase">
                  Or select a specific enquiry topic
                </p>

                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {quickTopics.map((topic) => (
                    <a
                      key={topic.title}
                      href={getWhatsAppUrl(topic.message)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-3 rounded-xl border border-border bg-white px-4 py-3.5 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
                    >
                      <span>{topic.title}</span>
                      <span aria-hidden="true" className="text-accent">
                        →
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
