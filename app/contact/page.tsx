import type { Metadata } from 'next';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { SectionHeader } from '@/components/ui/section-header';
import { SITE_INFO } from '@/lib/site-data';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Visit Siddhartha Architect & Consultant at Amarpath, Butwal, or reach us directly by phone and WhatsApp.',
};

const container = 'mx-auto w-full max-w-[1200px] px-5 sm:px-8';

export default function ContactPage() {
  return (
    <>
      <SiteHeader />

      <main className="w-full overflow-x-clip bg-white pt-20 pb-20 sm:pt-24 sm:pb-24 lg:pt-28">
        <div className={container}>
          <SectionHeader
            eyebrow="Contact"
            title="Get in touch"
            description="Visit our office or reach us directly by phone or WhatsApp."
          />

          <div className="mt-12 grid grid-cols-1 items-start gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
            {/* Location, Contact No & WhatsApp */}
            <div className="flex flex-col gap-7 rounded-2xl border border-border bg-surface p-7 sm:p-9">
              <div>
                <span className="text-xs font-semibold tracking-[0.12em] text-muted uppercase">
                  Location
                </span>
                <a
                  href={SITE_INFO.mapsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1.5 block font-heading text-lg font-semibold text-ink transition-colors hover:text-accent"
                >
                  {SITE_INFO.primaryOffice}
                </a>
              </div>

              <div>
                <span className="text-xs font-semibold tracking-[0.12em] text-muted uppercase">
                  Contact No.
                </span>
                <a
                  href={SITE_INFO.phoneHref}
                  className="mt-1.5 block font-heading text-lg font-semibold text-ink transition-colors hover:text-accent"
                >
                  {SITE_INFO.phone}
                </a>
              </div>

              <div className="flex flex-col gap-3 pt-2">
                <a
                  href={SITE_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold tracking-wide text-white transition-colors hover:bg-accent-hover"
                >
                  Chat on WhatsApp
                  <span aria-hidden="true">→</span>
                </a>

                <a
                  href={SITE_INFO.mapsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center justify-center rounded-full border border-border bg-white px-6 py-3 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  Open in Google Maps
                </a>
              </div>
            </div>

            {/* Embedded Map */}
            <div className="overflow-hidden rounded-2xl border border-border bg-surface">
              <iframe
                title="Siddhartha Architect and Consultant Location Map"
                src="https://maps.google.com/maps?q=SIDDHARTHA+ARCHITECT+AND+CONSULTANT,+Butwal&t=&z=16&ie=UTF8&iwloc=B&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[360px] w-full border-0 sm:h-[420px]"
              />
            </div>
          </div>
        </div>
      </main>

      <SiteFooter />
    </>
  );
}
