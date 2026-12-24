import type { Metadata } from 'next';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { ArchitecturalIcon } from '@/components/ui/architectural-icon';
import { ConsultationCTA } from '@/components/ui/consultation-cta';
import { SectionHeader } from '@/components/ui/section-header';
import { getWhatsAppUrl, SERVICES } from '@/lib/site-data';

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Explore our services: Architectural Design, Construction Execution, Interior Design, Project Planning, Structural Consultancy, Renovation, and Residential & Commercial Development.',
};

const container = 'mx-auto w-full max-w-[1200px] px-5 sm:px-8';

export default function ServicesPage() {
  return (
    <>
      <SiteHeader />

      <main>
        {/* Page Header */}
        <section className="arch-grid-bg border-b border-border bg-surface py-16 sm:py-20 lg:py-24">
          <div className={container}>
            <SectionHeader
              eyebrow="Our Capabilities"
              title="Architecture, engineering & construction expertise for every stage"
              description="Integrated architectural and engineering disciplines designed to take your residential, commercial, or renovation project from concept to completion with technical certainty."
            />
          </div>
        </section>

        {/* Detailed 7 Services */}
        <section className="bg-white py-20 sm:py-24">
          <div className={container}>
            <div className="flex flex-col gap-8">
              {SERVICES.map((service) => (
                <article
                  key={service.id}
                  id={service.id}
                  className="scroll-mt-24 rounded-2xl border border-border bg-white p-7 transition-colors hover:border-accent/40 sm:p-10"
                >
                  <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:gap-12">
                    <div>
                      <div className="flex items-center gap-4">
                        <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-surface text-accent">
                          <ArchitecturalIcon name={service.icon} className="h-6 w-6" />
                        </span>
                        <div>
                          <span className="text-xs font-semibold tracking-[0.14em] text-accent uppercase">
                            Service {service.number}
                          </span>
                          <h2 className="mt-0.5 font-heading text-2xl font-semibold text-ink">
                            {service.title}
                          </h2>
                        </div>
                      </div>

                      <p className="mt-5 text-base leading-relaxed text-muted">
                        {service.description}
                      </p>
                    </div>

                    <div className="flex flex-col justify-between rounded-xl border border-border bg-surface p-6">
                      <div>
                        <p className="m-0 text-xs font-semibold tracking-[0.14em] text-ink uppercase">
                          Key Deliverables
                        </p>
                        <ul className="mt-4 flex list-none flex-col gap-2.5 p-0 text-sm text-ink">
                          {service.deliverables.map((item) => (
                            <li key={item} className="flex items-start gap-2.5">
                              <span
                                aria-hidden="true"
                                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-6 border-t border-border pt-4">
                        <a
                          href={getWhatsAppUrl(
                            `Hello Siddhartha Architect & Consultant, I would like to enquire about ${service.title}.`
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-accent uppercase transition-colors hover:text-accent-hover"
                        >
                          Ask on WhatsApp
                          <span aria-hidden="true">→</span>
                        </a>
                      </div>
                    </div>
                  </div>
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
